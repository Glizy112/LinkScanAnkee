"use client";

import { useState, useEffect } from "react";

function Icon({ name, size = 18, color = "#8992B3" }) {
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
    case "close":
      return (
        <svg {...p}>
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      );
    case "link":
      return (
        <svg {...p}>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      );
    case "check":
      return (
        <svg {...p} stroke="#33C481">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      );
    case "send":
      return (
        <svg {...p}>
          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...p}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    default:
      return null;
  }
}

const SOURCE_OPTIONS = [
  { value: "", label: "Select where you found it..." },
  { value: "email", label: "Email / Newsletter" },
  { value: "social_media", label: "Social Media (Facebook, X, Instagram, etc.)" },
  { value: "messaging", label: "Messaging App (WhatsApp, Telegram, SMS)" },
  { value: "search_engine", label: "Search Engine Result" },
  { value: "advertisement", label: "Online Ad / Pop-up" },
  { value: "qr_code", label: "QR Code" },
  { value: "friend", label: "Friend / Colleague shared it" },
  { value: "other", label: "Other" },
];

const FREQUENCY_OPTIONS = [
  { value: "", label: "How often do you see links like this?" },
  { value: "first_time", label: "This is my first time" },
  { value: "rarely", label: "Rarely — once in a few months" },
  { value: "sometimes", label: "Sometimes — a few times a month" },
  { value: "often", label: "Often — almost every week" },
  { value: "very_often", label: "Very often — multiple times a week" },
];

const SUSPICION_OPTIONS = [
  { value: "", label: "What made you suspicious?" },
  { value: "typo_url", label: "Weird / misspelled URL" },
  { value: "urgency", label: "Urgent / threatening message" },
  { value: "too_good", label: "Too good to be true offer" },
  { value: "asked_info", label: "Asked for personal / banking info" },
  { value: "unknown_sender", label: "Unknown sender" },
  { value: "looks_off", label: "Just looked off / unprofessional" },
  { value: "other", label: "Other reason" },
];

export default function ReportLinkModal({ isOpen, onClose }) {
  const [url, setUrl] = useState("");
  const [source, setSource] = useState("");
  const [frequency, setFrequency] = useState("");
  const [suspicion, setSuspicion] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  const resetForm = () => {
    setUrl("");
    setSource("");
    setFrequency("");
    setSuspicion("");
    setNotes("");
    setSubmitted(false);
    setShake(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!url.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setLoading(true);

    // Simulate submission delay for UX
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // TODO: Replace with actual API call
    // await fetch("http://127.0.0.1:5000/report", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ url, source, frequency, suspicion, notes }),
    // });

    setLoading(false);
    setSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={handleClose}>
      <div
        style={styles.modal}
        className={shake ? "modal-shake" : ""}
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`
          @keyframes modalEnter {
            from { opacity: 0; transform: scale(0.94) translateY(12px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }
          @keyframes overlayEnter {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes modalShake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-6px); }
            40% { transform: translateX(6px); }
            60% { transform: translateX(-4px); }
            80% { transform: translateX(4px); }
          }
          @keyframes checkPop {
            0% { transform: scale(0); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
          }
          @keyframes successFade {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .modal-enter { animation: modalEnter 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
          .overlay-enter { animation: overlayEnter 0.25s ease forwards; }
          .modal-shake { animation: modalShake 0.45s ease; }
          .check-pop { animation: checkPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
          .success-fade { animation: successFade 0.4s ease forwards; }

          @media (prefers-reduced-motion: reduce) {
            .modal-enter, .overlay-enter, .modal-shake, .check-pop, .success-fade {
              animation: none;
            }
          }
        `}</style>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <div style={styles.headerIcon}>
              <Icon name="shield" size={18} color="#F2C744" />
            </div>
            <div>
              <h2 style={styles.title}>Report a Suspicious Link</h2>
              <p style={styles.subtitle}>
                Help the community stay safe. Your report stays anonymous.
              </p>
            </div>
          </div>
          <button onClick={handleClose} style={styles.closeBtn}>
            <Icon name="close" size={18} color="#7C86A8" />
          </button>
        </div>

        {/* Content */}
        <div style={styles.body}>
          {submitted ? (
            <div className="success-fade" style={styles.successWrap}>
              <div style={styles.checkCircle} className="check-pop">
                <Icon name="check" size={32} />
              </div>
              <h3 style={styles.successTitle}>Thank you!</h3>
              <p style={styles.successText}>
                Your report has been recorded. Our team will review the URL and
                add it to the threat database to protect other users.
              </p>
              <div style={styles.successActions}>
                <button onClick={resetForm} style={styles.secondaryBtn}>
                  Submit Another
                </button>
                <button onClick={handleClose} style={styles.primaryBtn}>
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              {/* URL Field */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  Suspicious URL <span style={styles.required}>*</span>
                </label>
                <div style={styles.inputWrap}>
                  <Icon name="link" size={16} color="#7C86A8" />
                  <input
                    type="url"
                    placeholder="https://suspicious-site.com/..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    style={styles.input}
                    spellCheck={false}
                    autoFocus
                  />
                </div>
              </div>

              {/* Source dropdown */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Where did you find this link?</label>
                <div style={styles.selectWrap}>
                  <select
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    style={styles.select}
                  >
                    {SOURCE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7C86A8"
                    strokeWidth="2"
                    style={styles.selectArrow}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </div>

              {/* Two-column row for frequency + suspicion */}
              <div style={styles.twoCol}>
                <div style={styles.fieldGroup}>
                  <label style={styles.label}>How often do you see these?</label>
                  <div style={styles.selectWrap}>
                    <select
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value)}
                      style={styles.select}
                    >
                      {FREQUENCY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#7C86A8"
                      strokeWidth="2"
                      style={styles.selectArrow}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </div>

                <div style={styles.fieldGroup}>
                  <label style={styles.label}>What made you suspicious?</label>
                  <div style={styles.selectWrap}>
                    <select
                      value={suspicion}
                      onChange={(e) => setSuspicion(e.target.value)}
                      style={styles.select}
                    >
                      {SUSPICION_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#7C86A8"
                      strokeWidth="2"
                      style={styles.selectArrow}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Notes textarea */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  Anything else we should know?{" "}
                  <span style={styles.optional}>(optional)</span>
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., They asked for my credit card details on a fake login page..."
                  style={styles.textarea}
                  rows={3}
                />
              </div>

              {/* Submit */}
              <div style={styles.actions}>
                <button
                  type="button"
                  onClick={handleClose}
                  style={styles.cancelBtn}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    ...styles.submitBtn,
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? "not-allowed" : "pointer",
                  }}
                >
                  {loading ? (
                    <span style={styles.btnContent}>
                      <span style={styles.spinner} />
                      Submitting...
                    </span>
                  ) : (
                    <span style={styles.btnContent}>
                      <Icon name="send" size={15} color="#fff" />
                      Submit Report
                    </span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(5, 7, 15, 0.75)",
    backdropFilter: "blur(6px)",
    WebkitBackdropFilter: "blur(6px)",
    zIndex: 10000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    animation: "overlayEnter 0.25s ease forwards",
  },
  modal: {
    width: "100%",
    maxWidth: "520px",
    background: "#0D111E",
    border: "1px solid #171B2C",
    borderRadius: "16px",
    boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
    overflow: "hidden",
    animation: "modalEnter 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    padding: "22px 24px 18px",
    borderBottom: "1px solid #171B2C",
    gap: "12px",
  },
  headerLeft: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
  },
  headerIcon: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    background: "rgba(242, 199, 68, 0.1)",
    border: "1px solid rgba(242, 199, 68, 0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: "2px",
  },
  title: {
    fontSize: "17px",
    fontWeight: 700,
    color: "#E9ECF6",
    margin: "0 0 4px",
    lineHeight: 1.3,
  },
  subtitle: {
    fontSize: "13px",
    color: "#7C86A8",
    margin: 0,
    lineHeight: 1.5,
  },
  closeBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "4px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "background 0.15s ease",
  },
  body: {
    padding: "22px 24px 24px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
  },
  label: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#C9CEE2",
  },
  required: {
    color: "#E8637A",
    marginLeft: "2px",
  },
  optional: {
    color: "#7C86A8",
    fontWeight: 400,
  },
  inputWrap: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#12162A",
    border: "1px solid #232945",
    borderRadius: "10px",
    padding: "11px 14px",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  },
  input: {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#E9ECF6",
    fontSize: "14px",
    fontFamily: "inherit",
    width: "100%",
  },
  selectWrap: {
    position: "relative",
  },
  select: {
    width: "100%",
    appearance: "none",
    WebkitAppearance: "none",
    background: "#12162A",
    border: "1px solid #232945",
    borderRadius: "10px",
    padding: "11px 36px 11px 14px",
    color: "#E9ECF6",
    fontSize: "14px",
    fontFamily: "inherit",
    cursor: "pointer",
    outline: "none",
    transition: "border-color 0.2s ease",
  },
  selectArrow: {
    position: "absolute",
    right: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    pointerEvents: "none",
  },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px",
  },
  textarea: {
    width: "100%",
    background: "#12162A",
    border: "1px solid #232945",
    borderRadius: "10px",
    padding: "12px 14px",
    color: "#E9ECF6",
    fontSize: "14px",
    fontFamily: "inherit",
    outline: "none",
    resize: "vertical",
    minHeight: "80px",
    lineHeight: 1.5,
    boxSizing: "border-box",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "4px",
    paddingTop: "6px",
    borderTop: "1px solid #171B2C",
  },
  cancelBtn: {
    padding: "10px 18px",
    borderRadius: "10px",
    border: "1px solid #232945",
    background: "transparent",
    color: "#7C86A8",
    fontSize: "13.5px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "all 0.15s ease",
  },
  submitBtn: {
    padding: "10px 20px",
    borderRadius: "10px",
    border: "none",
    background: "#2F6BFF",
    color: "#fff",
    fontSize: "13.5px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.15s ease",
  },
  btnContent: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  spinner: {
    display: "inline-block",
    width: "14px",
    height: "14px",
    border: "2px solid rgba(255,255,255,0.3)",
    borderTopColor: "#fff",
    borderRadius: "50%",
    animation: "spin 0.7s linear infinite",
  },
  // Success state
  successWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "24px 8px 8px",
  },
  checkCircle: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: "rgba(51, 196, 129, 0.1)",
    border: "1.5px solid rgba(51, 196, 129, 0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "18px",
  },
  successTitle: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#E9ECF6",
    margin: "0 0 8px",
  },
  successText: {
    fontSize: "13.5px",
    color: "#7C86A8",
    lineHeight: 1.6,
    margin: "0 0 24px",
    maxWidth: "380px",
  },
  successActions: {
    display: "flex",
    gap: "10px",
  },
  secondaryBtn: {
    padding: "10px 18px",
    borderRadius: "10px",
    border: "1px solid #232945",
    background: "transparent",
    color: "#C9CEE2",
    fontSize: "13.5px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
  },
  primaryBtn: {
    padding: "10px 20px",
    borderRadius: "10px",
    border: "none",
    background: "#2F6BFF",
    color: "#fff",
    fontSize: "13.5px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
  },
};