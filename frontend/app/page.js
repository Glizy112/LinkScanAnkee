// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import jsQR from "jsqr";
// import {
//   CircularProgressbar,
//   buildStyles,
// } from "react-circular-progressbar";

// import "react-circular-progressbar/dist/styles.css";
// export default function Home() {
//   const router = useRouter();
//   const [url, setUrl] = useState("");
//   const [result, setResult] = useState(null);
//   const [history, setHistory] = useState([]);
//   useEffect(() => {
//     const user = localStorage.getItem("user");

//     if (!user) {
//       router.push("/login");
//       return;
//     }
//     fetch("http://127.0.0.1:5000/history")
//       .then((res) => res.json())
//       .then((data) => setHistory(data))
//       .catch((err) => console.log(err));
//   }, []);
//   const [loading, setLoading] = useState(false);
//   const [scanTime, setScanTime] = useState("");
//   const handleQRUpload = (event) => {
//     const file = event.target.files[0];

//     if (!file) return;

//     const image = new Image();
//     image.src = URL.createObjectURL(file);

//     image.onload = () => {
//       const canvas = document.createElement("canvas");
//       const ctx = canvas.getContext("2d");

//       canvas.width = image.width;
//       canvas.height = image.height;

//       ctx.drawImage(image, 0, 0);

//       const imageData = ctx.getImageData(
//         0,
//         0,
//         canvas.width,
//         canvas.height
//       );

//       const code = jsQR(
//         imageData.data,
//         imageData.width,
//         imageData.height
//       );

//       if (code) {
//         if (
//           code.data.startsWith("http://") ||
//           code.data.startsWith("https://")
//         ) {
//           setUrl(code.data);
//         } else {
//           alert("QR code does not contain a website URL.");
//         }
//       } else {
//         alert("No QR Code Found");
//       }
//     };
//   };

//   const analyzeWebsite = async () => {
//     if (!url) {
//       alert("Please enter or upload a URL");
//       return;
//     }
//     setLoading(true);

//     try {
//       const response = await fetch("http://127.0.0.1:5000/validate", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ url }),
//       });

//       const data = await response.json();
//       console.log(data);
//       setResult(data);
//       const historyResponse = await fetch("http://127.0.0.1:5000/history");
//       const historyData = await historyResponse.json();
//       setHistory(historyData);
//       setLoading(false);
//       setScanTime(new Date().toLocaleString());
//     } catch (error) {
//       console.error(error);
//       setLoading(false);
//       alert("Cannot connect to backend");
//     }
//   };

//   return (
//     <main
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "center",
//         minHeight: "100vh",
//         padding: "20px",
//       }}
//     >
//       <div
//         style={{
//           width: "100%",
//           display: "flex",
//           justifyContent: "flex-end",
//           marginBottom: "20px",
//         }}
//       >
//         <button
//           onClick={() => {
//             localStorage.removeItem("user");
//             router.push("/login");
//           }}
//           style={{
//             backgroundColor: "#dc3545",
//             color: "white",
//             border: "none",
//             padding: "10px 20px",
//             borderRadius: "8px",
//             cursor: "pointer",
//             fontWeight: "bold",
//             fontSize: "15px",
//           }}
//         >
//           Logout
//         </button>
//       </div>
//       <h1>🛡️ Risk Assessment Engine</h1>

//       <p>Welcome</p>

//       <input
//         type="text"
//         value={url}
//         onChange={(e) => setUrl(e.target.value)}
//         placeholder="Enter Website URL"
//         style={{
//           width: "300px",
//           padding: "10px",
//           margin: "20px 0",
//         }}
//       />

//       <div
//         style={{
//           display: "flex",
//           gap: "15px",
//           marginTop: "10px",
//         }}
//       >
//         <button onClick={analyzeWebsite} disabled={loading}>
//           {loading ? "Scanning..." : "Analyze"}
//         </button>

//         <button
//           onClick={() => {
//             setUrl("");
//             setResult(null);
//           }}
//         >
//           Reset
//         </button>
//       </div>

//       {loading && (
//         <p
//           style={{
//             marginTop: "15px",
//             color: "#007bff",
//             fontWeight: "bold",
//           }}
//         >
//           🔍 Scanning website... Please wait.
//         </p>
//       )}

//       {
//         result && (
//           <>
//             <div
//               style={{
//                 marginTop: "30px",
//                 width: "100%",
//                 maxWidth: "900px",
//               }}
//             >
//               <div
//                 style={{
//                   width: "220px",
//                   height: "220px",
//                   margin: "auto",
//                 }}
//               >
//                 <CircularProgressbar
//                   value={result.risk_score}
//                   text={`${result.risk_score}/100`}
//                   styles={buildStyles({
//                     textSize: "12px",
//                     pathColor:
//                       result.severity === "High"
//                         ? "#dc3545"
//                         : result.severity === "Medium"
//                           ? "#ffc107"
//                           : "#28a745",

//                     trailColor: "#e9ecef",
//                     textColor: "#000",
//                   })}
//                 />
//               </div>
//               <p
//                 style={{
//                   textAlign: "center",
//                   marginTop: "15px",
//                   fontSize: "20px",
//                   fontWeight: "bold",
//                 }}
//               >
//                 Overall Risk Score
//               </p>

//               <div
//                 style={{
//                   marginTop: "20px",
//                   textAlign: "center",
//                 }}
//               >
//                 <span
//                   style={{
//                     padding: "10px 25px",
//                     borderRadius: "20px",
//                     color: "white",
//                     fontWeight: "bold",
//                     backgroundColor:
//                       result.severity === "High"
//                         ? "#dc3545"
//                         : result.severity === "Medium"
//                           ? "#ffc107"
//                           : "#28a745",
//                   }}
//                 >
//                   {result.severity?.toUpperCase()} RISK
//                 </span>
//               </div>
//               <p
//                 style={{
//                   textAlign: "center",
//                   marginTop: "15px",
//                   color: "#666",
//                   fontStyle: "italic",
//                 }}
//               >
//                 🕒 Scan Time: {scanTime}
//               </p>
//               <div
//                 style={{
//                   display: "grid",
//                   gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
//                   gap: "20px",
//                   marginTop: "30px",
//                 }}
//               ></div>
//               <div
//                 style={{
//                   marginTop: "30px",
//                   border: "1px solid #ddd",
//                   borderRadius: "10px",
//                   padding: "20px",
//                   backgroundColor: "#f8f9fa",
//                 }}
//               >
//                 <h2>🌐 Domain Health</h2>
//                 <p>
//                   <strong>Original URL:</strong>{" "}
//                   {result.original_url}
//                 </p>

//                 <p>
//                   <strong>Final URL:</strong>{" "}
//                   {result.final_url}
//                 </p>
//                 {result.original_url !== result.final_url && (
//                   <div
//                     style={{
//                       marginTop: "10px",
//                       padding: "10px",
//                       borderRadius: "8px",
//                       backgroundColor: "#fff3cd",
//                       color: "#856404",
//                       border: "1px solid #ffeeba",
//                       fontWeight: "bold",
//                     }}
//                   >
//                     ⚠️ This URL redirects to another website.
//                   </div>
//                 )}

//                 <p>
//                   <strong>Domain Age:</strong>{" "}
//                   {result.domain_age_days}{" "}days
//                 </p>

//                 <p>
//                   <strong>Entropy:</strong>{" "}
//                   {result.entropy}
//                 </p>

//                 <p>
//                   <strong>Brand:</strong>{" "}
//                   {result.brand_check?.brand || "None"}
//                 </p>

//                 <p>
//                   <strong>Impersonation:</strong>{" "}
//                   {result.brand_check?.impersonation ? "Yes" : "No"}
//                 </p>
//               </div>
//               <div
//                 style={{
//                   marginTop: "20px",
//                   border: "1px solid #ddd",
//                   borderRadius: "10px",
//                   padding: "20px",
//                   backgroundColor: "#eef6ff",
//                 }}
//               >
//                 <h2>🔒 SSL Status</h2>

//                 <p>
//                   <strong>SSL Certificate:</strong>{" "}
//                   {result.ssl_valid ? "✅ Valid" : "❌ Invalid"}
//                 </p>

//                 <p>
//                   <strong>Content Security Policy:</strong>{" "}
//                   {result.security_headers?.content_security_policy
//                     ? "✅ Present"
//                     : "❌ Missing"}
//                 </p>

//                 <p>
//                   <strong>X-Frame-Options:</strong>{" "}
//                   {result.security_headers?.x_frame_options
//                     ? "✅ Present"
//                     : "❌ Missing"}
//                 </p>
//               </div>
//             </div>
//             <div
//               style={{
//                 marginTop: "20px",
//                 border: "1px solid #ddd",
//                 borderRadius: "10px",
//                 padding: "20px",
//                 backgroundColor: "#fff8e1",
//               }}
//             >
//               <h2>📝 Active Scan</h2>

//               <p>
//                 <strong>Login Form:</strong>{" "}
//                 {result?.login_form ? "✅ Found" : "❌ Not Found"}
//               </p>

//               <p>
//                 <strong>External Form:</strong>{" "}
//                 {result?.external_form_action ? "✅ Yes" : "❌ No Found"}
//               </p>

//               <p>
//                 <strong>Hidden iframe:</strong>{" "}
//                 {result?.meta_refresh ? "✅ Found" : "❌ Not Found"}
//               </p>

//               <p>
//                 <strong>Meta Refresh:</strong>{" "}
//                 {result?.meta_refresh ? "✅ Found" : "❌ Not Found"}
//               </p>
//               {result?.matched_keywords?.length > 0 && (
//                 <div>
//                   <p>
//                     <strong>Suspicious Keywords:</strong>{" "}
//                     {result.matched_keywords.join(", ")}
//                   </p>

//                   <div
//                     style={{
//                       marginTop: "10px",
//                       padding: "12px",
//                       borderRadius: "8px",
//                       backgroundColor: "#fff3cd",
//                       color: "#856404",
//                       border: "1px solid #ffeeba",
//                       fontWeight: "bold",
//                     }}
//                   >
//                     ⚠️ This URL contains suspicious keywords that are commonly used in phishing or scam campaigns.
//                   </div>
//                 </div>
//               )}
//             </div>
//           </>
//         )
//       }
//       {result && (
//         <div
//           style={{
//             marginTop: "25px",
//             width: "100%",
//             maxWidth: "900px",
//             border: "1px solid #b6e4c9",
//             borderRadius: "12px",
//             backgroundColor: "#f4fff8",
//             padding: "20px",
//             boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
//           }}
//         >
//           <h2
//             style={{
//               color: "#198754",
//               marginBottom: "15px",
//             }}
//           >
//             🤖 AI Security Analysis
//           </h2>

//           <p
//             style={{
//               fontSize: "16px",
//               lineHeight: "1.8",
//               color: "#333",
//             }}
//           >
//             {result.ai_explanation?.includes("temporarily unavailable")
//               ? "⚠️ AI explanation is currently unavailable because the Gemini API quota has been exceeded. All security checks and risk analysis have been completed successfully."
//               : result.ai_explanation}
//           </p>
//         </div>

//       )}
//       {history.length > 0 && (
//         <div
//           style={{
//             marginTop: "40px",
//             width: "100%",
//             maxWidth: "900px",
//             background: "#fff",
//             padding: "20px",
//             borderRadius: "10px",
//             boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//           }}
//         >
//           <h2>📜 Scan History</h2>

//           <table
//             style={{
//               width: "100%",
//               borderCollapse: "collapse",
//             }}
//           >
//             <thead>
//               <tr>
//                 <th style={{ border: "1px solid #ddd", padding: "8px" }}>URL</th>
//                 <th style={{ border: "1px solid #ddd", padding: "8px" }}>Risk</th>
//                 <th style={{ border: "1px solid #ddd", padding: "8px" }}>Severity</th>
//                 <th style={{ border: "1px solid #ddd", padding: "8px" }}>Time</th>
//               </tr>
//             </thead>

//             <tbody>
//               {history.map((item, index) => (
//                 <tr key={index}>
//                   <td style={{ border: "1px solid #ddd", padding: "8px" }}>
//                     {item.url}
//                   </td>
//                   <td style={{ border: "1px solid #ddd", padding: "8px" }}>
//                     {item.risk_score}
//                   </td>
//                   <td style={{ border: "1px solid #ddd", padding: "8px" }}>
//                     {item.severity}
//                   </td>
//                   <td style={{ border: "1px solid #ddd", padding: "8px" }}>
//                     {item.scan_time}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <p>OR Upload QR Code</p>

//       <input
//         type="file"
//         accept="image/*"
//         onChange={handleQRUpload}
//       />
//     </main >

//   );
// }

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import jsQR from "jsqr";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
//import { SunspotLoader } from "react-awesome-loaders";

import "react-circular-progressbar/dist/styles.css";
import Link from "next/link";
import { MagnifyingGlass } from "react-loader-spinner";
import { useMascot } from "./components/mascot/MascotContext";
import ReportLinkModal from "./components/ReportLinkModal";

// export const SunspotLoaderComponent = () => {
//   return (
//     <>
//       <SunspotLoader
//         gradientColors={["#6366F1", "#E0E7FF"]}
//         shadowColor={"#3730A3"}
//         desktopSize={"128px"}
//         mobileSize={"100px"}
//       />
//     </>
//   );
// };
// ---------- small inline icon set (no extra deps) ----------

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
    case "scan":
      return (
        <svg {...p}>
          <path d="M4 8V5a1 1 0 0 1 1-1h3M20 8V5a1 1 0 0 0-1-1h-3M4 16v3a1 1 0 0 0 1 1h3M20 16v3a1 1 0 0 1-1 1h-3" />
          <path d="M4 12h16" />
        </svg>
      );
    case "upload":
      return (
        <svg {...p}>
          <path d="M12 16V4M12 4l-4 4M12 4l4 4" />
          <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
        </svg>
      );
    default:
      return null;
  }
}

// ---------- reusable stat card ----------

function StatCard({ icon, iconColor, label, value }) {
  return (
    <div style={styles.stat}>
      <div style={{ ...styles.statIconWrap, borderColor: iconColor }}>
        <Icon name={icon} size={16} color={iconColor} />
      </div>
      <div>
        <div style={styles.statLabel}>{label}</div>
        <div style={styles.statValue}>{value}</div>
      </div>
    </div>
  );
}

function severityColor(sev) {
  const s = (sev || "").toLowerCase();
  if (s === "high") return "#E8637A";
  if (s === "medium") return "#F2C744";
  if (s === "low") return "#33C481";
  return "#5B8CFF";
}

function CheckRow({ label, ok, okText = "Present", badText = "Missing" }) {
  return (
    <div style={styles.checkRow}>
      <span style={styles.checkLabel}>{label}</span>
      <span
        style={{
          ...styles.checkBadge,
          color: ok ? "#33C481" : "#E8637A",
          borderColor: ok ? "#1F4A38" : "#4A2430",
          background: ok ? "#10221A" : "#241318",
        }}
      >
        {ok ? okText : badText}
      </span>
    </div>
  );
}

export default function Home() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [changeOpacity, setChangeOpacity] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [reportOpen, setReportOpen] = useState(false);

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
      .then((data) => setHistory(data))
      .catch((err) => console.log(err));
  }, []);

  const [loading, setLoading] = useState(false);
  const [scanTime, setScanTime] = useState("");

  const { setScoreExpression, triggerReaction } = useMascot();

  const handleQRUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const image = new Image();
    image.src = URL.createObjectURL(file);

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = image.width;
      canvas.height = image.height;

      ctx.drawImage(image, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      const code = jsQR(imageData.data, imageData.width, imageData.height);

      if (code) {
        if (
          code.data.startsWith("http://") ||
          code.data.startsWith("https://")
        ) {
          setUrl(code.data);
          triggerReaction("celebrate", "QR code detected! Ready to scan!");
        } else {
          alert("QR code does not contain a website URL.");
        }
      } else {
        alert("No QR Code Found");
      }
    };
  };

  const analyzeWebsite = async () => {
    if (!url) {
      alert("Please enter or upload a URL");
      return;
    }
    setLoading(true);
    triggerReaction("scanning", "Scanning the website...");

    try {
      const response = await fetch("http://127.0.0.1:5000/validate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();
      setResult(data);

      if (data.risk_score !== undefined) {
        setScoreExpression(data.risk_score);
      }
      //For a small delay in AI explanation:
      if (
        data.ai_explanation &&
        !data.ai_explanation.includes("temporarily unavailable")
      ) {
        setTimeout(() => {
          triggerReaction("idle", data.ai_explanation.substring(0, 60) + "...");
        }, 3200);
      }

      const historyResponse = await fetch("http://127.0.0.1:5000/history");
      const historyData = await historyResponse.json();
      setHistory(historyData);
      setLoading(false);
      setScanTime(new Date().toLocaleString());
    } catch (error) {
      console.error(error);
      setLoading(false);
      triggerReaction("sad", "Oops! Cannot connect to backend.");
      alert("Cannot connect to backend");
    }
  };

  const totalScans = history.length;
  const highCount = history.filter(
    (h) => (h.severity || "").toLowerCase() === "high",
  ).length;
  const mediumCount = history.filter(
    (h) => (h.severity || "").toLowerCase() === "medium",
  ).length;
  const lowCount = history.filter(
    (h) => (h.severity || "").toLowerCase() === "low",
  ).length;
  const lastScanLabel = scanTime || history[0]?.scan_time || "—";

  const userLabel =
    currentUser?.name || currentUser?.email || currentUser?.username || "User";
  const userInitials = userLabel
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const filteredHistory = history.filter((item) =>
    item?.url?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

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
          .ds-sidebar .ds-nav > div {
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
          .ds-stat-row {
            flex-direction: column;
            align-items: flex-start;
          }
          .ds-content-grid {
            grid-template-columns: 1fr !important;
          }
          .ds-scan-row {
            flex-direction: column;
            align-items: stretch;
          }
          .ds-scan-row button {
            width: 100%;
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
            <Link
              href="/"
              style={{ ...styles.navItem, ...styles.navItemActive }}
            >
              <Icon name="grid" size={17} color="#EAF0FF" />
              <span style={{ color: "#EAF0FF", fontWeight: 600 }}>
                Dashboard
              </span>
            </Link>
            <Link href="/history" style={styles.navItem}>
              <Icon name="history" size={17} color="#8992B3" />
              <span style={{ color: "#8992B3", fontWeight: 500 }}>
                Scan History
              </span>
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
            <div
              style={styles.searchBox}
              className="ds-search-box focus-within:border-[#3E6BFF] focus-within:ring-1 focus-within:ring-[#3E6BFF]"
            >
              <Icon name="search" size={16} color="#7C86A8" />
              <input
                placeholder="Search scan history"
                style={styles.searchInput}
                className="ds-input"
                onChange={(e) => setSearchQuery(e.target.value)}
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
            <div className="flex items-center justify-between">
              <div>
                <h1 style={styles.panelTitle}>🛡️ Risk Assessment Engine</h1>
                <p style={styles.panelSubtitle}>
                  Scan URLs and QR codes for phishing and security risk signals.
                </p>
              </div>
              {/* <button className="border border-yellow-500 rounded-lg p-2 flex items-center">
                <p className="text-base">⚠️ Report a Link</p>
              </button> */}

              <button
                onClick={() => setReportOpen(true)}
                style={{
                  border: "1px solid rgba(242, 199, 68, 0.35)",
                  borderRadius: "10px",
                  padding: "10px 16px",
                  background: "rgba(242, 199, 68, 0.06)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    color: "#F2C744",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  ⚠️ Report a Link
                </span>
              </button>
            </div>
            {/* Stat row */}
            <div style={styles.statRow} className="ds-stat-row">
              <StatCard
                icon="grid"
                iconColor="#5B8CFF"
                label="Total Scans"
                value={totalScans}
              />
              <StatCard
                icon="grid"
                iconColor="#E8637A"
                label="High Risk"
                value={highCount}
              />
              <StatCard
                icon="grid"
                iconColor="#F2C744"
                label="Medium Risk"
                value={mediumCount}
              />
              <StatCard
                icon="grid"
                iconColor="#33C481"
                label="Low Risk"
                value={lowCount}
              />
              <StatCard
                icon="history"
                iconColor="#8A6BFF"
                label="Last Scan"
                value={lastScanLabel}
              />
            </div>

            {/* Scan input card */}
            <div style={styles.card}>
              <div style={styles.scanRow}>
                <div style={styles.urlFieldWrap}>
                  <Icon name="scan" size={16} color="#7C86A8" />
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Enter website URL"
                    style={styles.urlField}
                    className="ds-input"
                  />
                </div>

                <button
                  onClick={analyzeWebsite}
                  disabled={loading}
                  style={{
                    ...styles.primaryBtn,
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? "not-allowed" : "pointer",
                  }}
                >
                  {loading ? "Scanning..." : "Analyze"}
                </button>

                <button
                  onClick={() => {
                    setUrl("");
                    setResult(null);
                  }}
                  style={styles.secondaryBtn}
                >
                  Reset
                </button>
              </div>

              <div style={styles.divider} />

              <label style={styles.qrUploadRow}>
                <Icon name="upload" size={16} color="#7C86A8" />
                <span style={styles.qrUploadText}>
                  Or upload a QR code image to extract its URL
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleQRUpload}
                  style={{ display: "none" }}
                />
                <span style={styles.qrUploadBtn}>Choose file</span>
              </label>

              {loading && (
                <MagnifyingGlass
                  visible={true}
                  height="80"
                  width="80"
                  ariaLabel="magnifying-glass-loading"
                  wrapperStyle={{}}
                  wrapperClass="magnifying-glass-wrapper"
                  glassColor="#c0efff"
                  color="#e15b64"
                />
                // <p style={styles.scanningText}>
                //   🔍 Scanning website... Please wait.
                // </p>
              )}
            </div>

            {/* Results */}
            {result && (
              <>
                <div style={styles.contentGrid}>
                  {/* Gauge card */}
                  <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Overall Risk Score</h3>
                    <div style={styles.gaugeWrap}>
                      <CircularProgressbar
                        value={result.risk_score}
                        text={`${result.risk_score}/100`}
                        styles={buildStyles({
                          textSize: "13px",
                          pathColor: severityColor(result.severity),
                          trailColor: "#1A2036",
                          textColor: "#EAF0FF",
                        })}
                      />
                    </div>
                    <div style={styles.severityWrap}>
                      <span
                        style={{
                          ...styles.severityBadge,
                          background: severityColor(result.severity),
                        }}
                      >
                        {result.severity?.toUpperCase()} RISK
                      </span>
                    </div>
                    <p style={styles.scanTimeText}>🕒 Scan Time: {scanTime}</p>
                  </div>

                  {/* AI analysis card */}
                  <div style={styles.card}>
                    <h3 style={styles.cardTitle}>🤖 AI Security Analysis</h3>
                    <p style={styles.aiText}>
                      {result.ai_explanation?.includes(
                        "temporarily unavailable",
                      )
                        ? "⚠️ AI explanation is currently unavailable because the Gemini API quota has been exceeded. All security checks and risk analysis have been completed successfully."
                        : result.ai_explanation}
                    </p>
                  </div>
                </div>

                <div style={styles.contentGrid}>
                  {/* Domain health */}
                  <div style={styles.card}>
                    <h3 style={styles.cardTitle}>🌐 Domain Health</h3>

                    <div style={styles.infoRow}>
                      <span style={styles.infoLabel}>Original URL</span>
                      <span style={styles.infoValue}>
                        {result.original_url}
                      </span>
                    </div>
                    <div style={styles.infoRow}>
                      <span style={styles.infoLabel}>Final URL</span>
                      <span style={styles.infoValue}>{result.final_url}</span>
                    </div>

                    {result.original_url !== result.final_url && (
                      <div style={styles.warningBox}>
                        ⚠️ This URL redirects to another website.
                      </div>
                    )}

                    <div style={styles.infoRow}>
                      <span style={styles.infoLabel}>Domain Age</span>
                      <span style={styles.infoValue}>
                        {result.domain_age_days} days
                      </span>
                    </div>
                    <div style={styles.infoRow}>
                      <span style={styles.infoLabel}>Entropy</span>
                      <span style={styles.infoValue}>{result.entropy}</span>
                    </div>
                    <div style={styles.infoRow}>
                      <span style={styles.infoLabel}>Brand</span>
                      <span style={styles.infoValue}>
                        {result.brand_check?.brand || "None"}
                      </span>
                    </div>
                    <CheckRow
                      label="Impersonation"
                      ok={!result.brand_check?.impersonation}
                      okText="No"
                      badText="Yes"
                    />
                  </div>

                  {/* SSL status */}
                  <div style={styles.card}>
                    <h3 style={styles.cardTitle}>🔒 SSL Status</h3>
                    <CheckRow
                      label="SSL Certificate"
                      ok={result.ssl_valid}
                      okText="Valid"
                      badText="Invalid"
                    />
                    <CheckRow
                      label="Content Security Policy"
                      ok={result.security_headers?.content_security_policy}
                    />
                    <CheckRow
                      label="X-Frame-Options"
                      ok={result.security_headers?.x_frame_options}
                    />
                  </div>
                </div>

                {/* Active scan */}
                <div style={styles.card}>
                  <h3 style={styles.cardTitle}>📝 Active Scan</h3>
                  <CheckRow
                    label="Login Form"
                    ok={result?.login_form}
                    okText="Found"
                    badText="Not Found"
                  />
                  <CheckRow
                    label="External Form"
                    ok={result?.external_form_action}
                    okText="Yes"
                    badText="No"
                  />
                  <CheckRow
                    label="Meta Refresh"
                    ok={result?.meta_refresh}
                    okText="Found"
                    badText="Not Found"
                  />

                  {result?.matched_keywords?.length > 0 && (
                    <>
                      <div style={styles.infoRow}>
                        <span style={styles.infoLabel}>
                          Suspicious Keywords
                        </span>
                        <span style={styles.infoValue}>
                          {result.matched_keywords.join(", ")}
                        </span>
                      </div>
                      <div style={styles.warningBox}>
                        ⚠️ This URL contains suspicious keywords that are
                        commonly used in phishing or scam campaigns.
                      </div>
                    </>
                  )}
                </div>
              </>
            )}

            {/* History table */}
            {filteredHistory.length > 0 && (
              <div style={styles.card}>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <h3 style={styles.cardTitle}>📜 Scan History</h3>
                  <Link
                    href={"/history"}
                    className="text-gray-100 font-normal underline opacity-100 hover:opacity-80"
                    // style={
                    //   changeOpacity === true
                    //     ? {
                    //         color: "rgba(255,255,255,0.8)",
                    //         fontWeight: 400,
                    //         textDecoration: "underline",
                    //         alignSelf: "end",
                    //         opacity: 0.8,
                    //       }
                    //     : {
                    //         color: "rgba(255,255,255,0.8)",
                    //         fontWeight: 400,
                    //         textDecoration: "underline",
                    //         alignSelf: "end",
                    //         opacity: 1,
                    //       }
                    // }
                    // onMouseEnter={() => setChangeOpacity(true)}
                    // onMouseLeave={() => setChangeOpacity(false)}
                  >
                    View All
                  </Link>
                </div>
                <div style={{ overflowX: "auto" }}>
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
                      {filteredHistory.slice(0, 4).map((item, index) => (
                        <tr key={index}>
                          <td style={styles.td}>{item.url}</td>
                          <td style={styles.td}>{item.risk_score}</td>
                          <td style={styles.td}>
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
                          <td style={styles.td}>{item.scan_time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <ReportLinkModal isOpen={reportOpen} onClose={() => setReportOpen(false)} />
    </div>
  );
}

// ---------- styles ----------

const styles = {
  page: {
    minHeight: "100vh",
    background: "#05070F",
    padding: "20px",
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    color: "#E9ECF6",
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
    fontSize: "14px",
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
    width: "80%",
  },
  searchInput: {
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#E9ECF6",
    fontSize: "16px",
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
    fontSize: "14px",
    fontWeight: 700,
    color: "#fff",
    flexShrink: 0,
  },
  userName: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#E9ECF6",
  },
  userRole: {
    fontSize: "13px",
    color: "#7C86A8",
  },
  panel: {
    padding: "26px 28px 32px",
    flex: 1,
  },
  panelTitle: {
    fontSize: "22px",
    fontWeight: 700,
    margin: "0 0 4px",
  },
  panelSubtitle: {
    fontSize: "14px",
    color: "#7C86A8",
    margin: "0 0 20px",
  },
  statRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    border: "1px solid #171B2C",
    borderRadius: "14px",
    padding: "20px 22px",
    marginBottom: "22px",
    background: "#0D111E",
    flexWrap: "wrap",
  },
  stat: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  statIconWrap: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    border: "1.5px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  statLabel: {
    fontSize: "12px",
    color: "#7C86A8",
    marginBottom: "2px",
  },
  statValue: {
    fontSize: "16px",
    fontWeight: 700,
    color: "#EAF0FF",
  },
  card: {
    background: "#0D111E",
    border: "1px solid #171B2C",
    borderRadius: "14px",
    padding: "22px",
    marginBottom: "18px",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: 700,
    margin: "0 0 16px",
  },
  scanRow: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  urlFieldWrap: {
    flex: 1,
    minWidth: "220px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "1px solid #232945",
    borderRadius: "9px",
    padding: "10px 14px",
    background: "#12162A",
  },
  urlField: {
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#E9ECF6",
    fontSize: "13.5px",
    width: "100%",
  },
  primaryBtn: {
    padding: "10px 22px",
    borderRadius: "9px",
    border: "none",
    background: "#2F6BFF",
    color: "#fff",
    fontSize: "13.5px",
    fontWeight: 600,
  },
  secondaryBtn: {
    padding: "10px 22px",
    borderRadius: "9px",
    border: "1px solid #232945",
    background: "transparent",
    color: "#C9CEE2",
    fontSize: "13.5px",
    fontWeight: 600,
    cursor: "pointer",
  },
  divider: {
    height: "1px",
    background: "#171B2C",
    margin: "18px 0",
  },
  qrUploadRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
  },
  qrUploadText: {
    fontSize: "13px",
    color: "#7C86A8",
    flex: 1,
  },
  qrUploadBtn: {
    padding: "8px 16px",
    borderRadius: "8px",
    border: "1px solid #232945",
    background: "#12162A",
    color: "#C9CEE2",
    fontSize: "12.5px",
    fontWeight: 600,
  },
  scanningText: {
    marginTop: "14px",
    color: "#5B8CFF",
    fontWeight: 600,
    fontSize: "13px",
  },
  contentGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
  },
  gaugeWrap: {
    width: "180px",
    height: "180px",
    margin: "0 auto",
  },
  severityWrap: {
    textAlign: "center",
    marginTop: "18px",
  },
  severityBadge: {
    padding: "8px 22px",
    borderRadius: "20px",
    color: "#0B0E1A",
    fontWeight: 700,
    fontSize: "12.5px",
  },
  scanTimeText: {
    textAlign: "center",
    marginTop: "12px",
    color: "#7C86A8",
    fontSize: "12.5px",
    fontStyle: "italic",
  },
  aiText: {
    fontSize: "13.5px",
    lineHeight: 1.7,
    color: "#C9CEE2",
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    padding: "9px 0",
    borderBottom: "1px solid #171B2C",
    fontSize: "13px",
  },
  infoLabel: {
    color: "#7C86A8",
    flexShrink: 0,
  },
  infoValue: {
    color: "#E9ECF6",
    textAlign: "right",
    wordBreak: "break-all",
  },
  warningBox: {
    marginTop: "12px",
    padding: "10px 14px",
    borderRadius: "8px",
    background: "#241C0D",
    color: "#F2C744",
    border: "1px solid #4A3A15",
    fontWeight: 600,
    fontSize: "12.5px",
  },
  checkRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "9px 0",
    borderBottom: "1px solid #171B2C",
    fontSize: "13px",
  },
  checkLabel: {
    color: "#C9CEE2",
  },
  checkBadge: {
    padding: "4px 12px",
    borderRadius: "20px",
    border: "1px solid",
    fontSize: "11.5px",
    fontWeight: 700,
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
    maxWidth: "260px",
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
};
