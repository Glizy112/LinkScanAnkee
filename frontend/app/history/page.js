"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ---------- small inline icon set (shared visual language with dashboard) ----------

function Icon({ name, size = 17, color = "#8992B3" }) {
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (name) {
    case "grid":
      return (
        <svg {...p}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "history":
      return (
        <svg {...p}>
          <path d="M3 12a9 9 0 1 0 3-6.7" />
          <path d="M3 4v5h5" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "gear":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
        </svg>
      );
    case "search":
      return (
        <svg {...p}>
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-3.5-3.5" />
        </svg>
      );
    case "bell":
      return (
        <svg {...p}>
          <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" />
          <path d="M10 20a2 2 0 0 0 4 0" />
        </svg>
      );
    case "logout":
      return (
        <svg {...p}>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <path d="M16 17l5-5-5-5" />
          <path d="M21 12H9" />
        </svg>
      );
    default:
      return null;
  }
}

function severityColor(sev) {
  const s = (sev || "").toLowerCase();
  if (s === "high") return "#E8637A";
  if (s === "medium") return "#F2C744";
  if (s === "low") return "#33C481";
  return "#5B8CFF";
}

const SEVERITY_FILTERS = ["All", "High", "Medium", "Low"];

export default function ScanHistoryPage() {
  const router = useRouter();
  const [history, setHistory] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      router.push("/login");
      return;
    }

    try {
      setCurrentUser(JSON.parse(user));
    } catch {
      setCurrentUser(null);
    }

    fetch("http://127.0.0.1:5000/history")
      .then((res) => res.json())
      .then((data) => {
        setHistory(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const filteredHistory = useMemo(() => {
    return history.filter((item) => {
      const matchesQuery = (item.url || "")
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesSeverity =
        severityFilter === "All" ||
        (item.severity || "").toLowerCase() === severityFilter.toLowerCase();
      return matchesQuery && matchesSeverity;
    });
  }, [history, query, severityFilter]);

  const userLabel =
    currentUser?.name || currentUser?.email || currentUser?.username || "User";
  const userInitials = userLabel
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div style={styles.page}>
      <style>{`
        .ds-input {
          font-size: 16px !important;
        }
        @media (max-width: 900px) {
          .ds-shell {
            flex-direction: column;
            min-height: auto !important;
          }
          .ds-sidebar {
            width: 100% !important;
            flex-direction: row;
            align-items: center;
            overflow-x: auto;
            padding: 14px !important;
          }
          .ds-sidebar .ds-nav {
            flex-direction: row;
            gap: 4px;
          }
          .ds-sidebar .ds-nav > a > div {
            white-space: nowrap;
          }
          .ds-logout-btn {
            white-space: nowrap;
          }
          .ds-topbar {
            padding: 14px 16px !important;
          }
          .ds-search-box {
            width: 100% !important;
          }
          .ds-panel {
            padding: 18px 16px 24px !important;
          }
          .ds-filter-row {
            flex-direction: column;
            align-items: stretch !important;
          }
          .ds-td {
            white-space: normal !important;
            max-width: none !important;
          }
        }
      `}</style>

      <div style={styles.shell} className="ds-shell">
        {/* ---------- Sidebar ---------- */}
        <aside style={styles.sidebar} className="ds-sidebar">
          <div style={styles.brand}>
            <div style={styles.brandMark} />
            <span style={styles.brandText}>ScanLink</span>
          </div>

          <nav style={styles.nav} className="ds-nav">
            <Link href="/" style={{ textDecoration: "none" }}>
              <div style={styles.navItem}>
                <Icon name="grid" size={17} color="#8992B3" />
                <span style={{ color: "#8992B3", fontWeight: 500 }}>
                  Dashboard
                </span>
              </div>
            </Link>
            <Link href="/history" style={{ textDecoration: "none" }}>
              <div style={{ ...styles.navItem, ...styles.navItemActive }}>
                <Icon name="history" size={17} color="#EAF0FF" />
                <span style={{ color: "#EAF0FF", fontWeight: 600 }}>
                  Scan History
                </span>
              </div>
            </Link>
            <Link href="/settings" style={styles.navItem}>
              <Icon name="gear" size={17} color="#8992B3" />
              <span style={{ color: "#8992B3", fontWeight: 500 }}>
                Settings
              </span>
            </Link>
          </nav>

          <button
            style={styles.logoutBtn}
            className="ds-logout-btn"
            onClick={() => {
              localStorage.removeItem("user");
              router.push("/login");
            }}
          >
            <Icon name="logout" size={16} color="#E8637A" />
            Logout
          </button>
        </aside>

        {/* ---------- Main column ---------- */}
        <div style={styles.main}>
          {/* Top bar */}
          <div style={styles.topbar} className="ds-topbar">
            <div style={styles.searchBox} className="ds-search-box">
              <Icon name="search" size={16} color="#7C86A8" />
              <input
                placeholder="Search by URL"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={styles.searchInput}
                className="ds-input"
              />
            </div>

            <div style={styles.topRight}>
              <div style={styles.bellWrap}>
                <Icon name="bell" size={18} color="#C9CEE2" />
                <span style={styles.bellDot} />
              </div>
              <div style={styles.avatar}>{userInitials || "U"}</div>
              <div>
                <div style={styles.userName}>{userLabel}</div>
                <div style={styles.userRole}>Security Analyst</div>
              </div>
            </div>
          </div>

          {/* Panel */}
          <div style={styles.panel} className="ds-panel">
            <h1 style={styles.panelTitle}>📜 Scan History</h1>
            <p style={styles.panelSubtitle}>
              Every URL you've scanned, with its risk score and severity.
            </p>

            <div style={styles.card}>
              <div style={styles.filterRow} className="ds-filter-row">
                <div style={styles.filterPills}>
                  {SEVERITY_FILTERS.map((f) => (
                    <button
                      key={f}
                      onClick={() => setSeverityFilter(f)}
                      style={{
                        ...styles.filterPill,
                        ...(severityFilter === f
                          ? styles.filterPillActive
                          : {}),
                      }}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <span style={styles.resultCount}>
                  {filteredHistory.length} scan
                  {filteredHistory.length === 1 ? "" : "s"}
                </span>
              </div>

              <div style={{ overflowX: "auto", marginTop: "16px" }}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>URL</th>
                      <th style={styles.th}>Risk</th>
                      <th style={styles.th}>Severity</th>
                      <th style={styles.th}>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHistory.map((item, index) => (
                      <tr key={index}>
                        <td style={styles.td} className="ds-td">
                          {item.url}
                        </td>
                        <td style={styles.td} className="ds-td">
                          {item.risk_score}
                        </td>
                        <td style={styles.td} className="ds-td">
                          <span
                            style={{
                              ...styles.severityPill,
                              color: severityColor(item.severity),
                              borderColor: severityColor(item.severity),
                            }}
                          >
                            {item.severity}
                          </span>
                        </td>
                        <td style={styles.td} className="ds-td">
                          {item.scan_time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {!loading && filteredHistory.length === 0 && (
                  <p style={styles.emptyText}>
                    {history.length === 0
                      ? "No scans yet — run your first scan from the Dashboard."
                      : "No scans match your search/filter."}
                  </p>
                )}
                {loading && <p style={styles.emptyText}>Loading history...</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- styles (shared visual language with the dashboard) ----------

const styles = {
  page: {
    minHeight: "100vh",
    background: "#05070F",
    padding: "20px",
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    color: "#E9ECF6",
    overflowX: "hidden",
  },
  shell: {
    display: "flex",
    maxWidth: "1440px",
    margin: "0 auto",
    background: "#0B0E1A",
    border: "1px solid #171B2C",
    borderRadius: "16px",
    overflow: "hidden",
    minHeight: "860px",
  },
  sidebar: {
    width: "230px",
    flexShrink: 0,
    borderRight: "1px solid #171B2C",
    padding: "22px 14px",
    background: "#0A0D18",
    display: "flex",
    flexDirection: "column",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "0 10px",
    marginBottom: "28px",
  },
  brandMark: {
    width: "18px",
    height: "18px",
    borderRadius: "5px",
    background: "linear-gradient(135deg, #3E6BFF, #7C5CFF)",
  },
  brandText: {
    fontSize: "20px",
    color: "#8992B3",
    fontWeight: 600,
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    flex: 1,
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "11px",
    padding: "10px 12px",
    borderRadius: "9px",
    fontSize: "14px",
    cursor: "pointer",
  },
  navItemActive: {
    background: "#141A2E",
    border: "1px solid #232B4A",
  },
  logoutBtn: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    padding: "10px 12px",
    borderRadius: "9px",
    border: "1px solid #2A1A21",
    background: "#160D10",
    color: "#E8637A",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
  },
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
  topbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "18px 28px",
    borderBottom: "1px solid #171B2C",
    flexWrap: "wrap",
    gap: "12px",
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#12162590",
    border: "1px solid #1E2338",
    borderRadius: "9px",
    padding: "9px 14px",
    width: "280px",
  },
  searchInput: {
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#E9ECF6",
    fontSize: "13.5px",
    width: "100%",
  },
  topRight: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  bellWrap: {
    position: "relative",
    display: "flex",
  },
  bellDot: {
    position: "absolute",
    top: "-1px",
    right: "-1px",
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#3E6BFF",
    border: "1.5px solid #0B0E1A",
  },
  avatar: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #3E6BFF, #7C5CFF)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: 700,
    color: "#fff",
    flexShrink: 0,
  },
  userName: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#E9ECF6",
  },
  userRole: {
    fontSize: "11.5px",
    color: "#7C86A8",
  },
  panel: {
    padding: "26px 28px 32px",
    flex: 1,
  },
  panelTitle: {
    fontSize: "20px",
    fontWeight: 700,
    margin: "0 0 4px",
  },
  panelSubtitle: {
    fontSize: "14px",
    color: "#7C86A8",
    margin: "0 0 20px",
  },
  card: {
    background: "#0D111E",
    border: "1px solid #171B2C",
    borderRadius: "14px",
    padding: "22px",
  },
  filterRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap",
  },
  filterPills: {
    display: "flex",
    gap: "8px",
    background: "#0A0D18",
    border: "1px solid #171B2C",
    borderRadius: "10px",
    padding: "4px",
  },
  filterPill: {
    padding: "7px 14px",
    borderRadius: "8px",
    border: "none",
    background: "transparent",
    color: "#7C86A8",
    fontSize: "12.5px",
    fontWeight: 600,
    cursor: "pointer",
  },
  filterPillActive: {
    background: "#1B4BFF",
    color: "#fff",
  },
  resultCount: {
    fontSize: "12.5px",
    color: "#7C86A8",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px",
  },
  th: {
    textAlign: "left",
    padding: "10px 12px",
    color: "#7C86A8",
    borderBottom: "1px solid #232945",
    fontWeight: 600,
  },
  td: {
    padding: "10px 12px",
    borderBottom: "1px solid #171B2C",
    color: "#C9CEE2",
    maxWidth: "320px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  severityPill: {
    padding: "3px 10px",
    borderRadius: "20px",
    border: "1px solid",
    fontSize: "11px",
    fontWeight: 700,
  },
  emptyText: {
    textAlign: "center",
    padding: "26px 0",
    color: "#7C86A8",
    fontSize: "13px",
  },
};