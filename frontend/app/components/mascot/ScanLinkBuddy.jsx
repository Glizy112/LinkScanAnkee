"use client";

import { useMascot } from "./MascotContext";

export default function ScanLinkBuddy() {
  const { expression, message, showMessage, isMinimized, toggleMinimize } = useMascot();

  const getEyeY = () => {
    switch (expression) {
      case "happy": return 44;
      case "worried": return 46;
      case "sad": return 48;
      case "scanning": return 42;
      case "celebrate": return 40;
      case "confused": return 44;
      case "goodbye": return 46;
      default: return 44;
    }
  };

  const getEyeScaleY = () => {
    switch (expression) {
      case "happy": return 1.1;
      case "worried": return 0.85;
      case "sad": return 0.75;
      case "scanning": return 1;
      case "celebrate": return 1.15;
      case "confused": return 1;
      case "goodbye": return 0.9;
      default: return 1;
    }
  };

  const getMouthPath = () => {
    switch (expression) {
      case "happy":
        return "M 42 62 Q 60 78 78 62";
      case "worried":
        return "M 45 68 Q 60 58 75 68";
      case "sad":
        return "M 46 72 Q 60 62 74 72";
      case "scanning":
        return "M 48 65 L 52 65 L 56 61 L 60 65 L 64 65 L 68 61 L 72 65";
      case "celebrate":
        return "M 40 60 Q 60 82 80 60";
      case "confused":
        return "M 52 66 Q 60 62 68 66";
      case "goodbye":
        return "M 45 68 Q 60 60 75 68";
      default:
        return "M 48 65 Q 60 70 72 65";
    }
  };

  const getEyebrowY = () => {
    switch (expression) {
      case "happy": return 32;
      case "worried": return 30;
      case "sad": return 28;
      case "scanning": return 30;
      case "celebrate": return 30;
      case "confused": return 28;
      case "goodbye": return 32;
      default: return 34;
    }
  };

  const getEyebrowRotation = () => {
    switch (expression) {
      case "happy": return "rotate(-5 36 34) rotate(5 84 34)";
      case "worried": return "rotate(8 36 34) rotate(-8 84 34)";
      case "sad": return "rotate(12 36 34) rotate(-12 84 34)";
      case "scanning": return "rotate(-2 36 34) rotate(2 84 34)";
      case "celebrate": return "rotate(-8 36 34) rotate(8 84 34)";
      case "confused": return "rotate(10 36 34) rotate(-5 84 34)";
      case "goodbye": return "rotate(5 36 34) rotate(-5 84 34)";
      default: return "";
    }
  };

  const getAnimationClass = () => {
    switch (expression) {
      case "happy": return "buddy-happy";
      case "worried": return "buddy-worried";
      case "sad": return "buddy-sad";
      case "scanning": return "buddy-scanning";
      case "celebrate": return "buddy-celebrate";
      case "confused": return "buddy-confused";
      case "goodbye": return "buddy-goodbye";
      default: return "buddy-idle";
    }
  };

  const getGlowColor = () => {
    switch (expression) {
      case "happy": return "#33C481";
      case "worried": return "#F2C744";
      case "sad": return "#E8637A";
      case "scanning": return "#5B8CFF";
      case "celebrate": return "#7C5CFF";
      default: return "#3E6BFF";
    }
  };

  if (isMinimized) {
    return (
      <div style={styles.minimizedWrap}>
        <button onClick={toggleMinimize} style={styles.minimizedBtn}>
          <svg width="40" height="40" viewBox="0 0 120 120">
            <defs>
              <linearGradient id="miniGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3E6BFF" />
                <stop offset="100%" stopColor="#7C5CFF" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="50" fill="url(#miniGrad)" />
            <ellipse cx="44" cy="54" rx="6" ry="7" fill="#E9ECF6" />
            <ellipse cx="76" cy="54" rx="6" ry="7" fill="#E9ECF6" />
            <path d="M 48 68 Q 60 76 72 68" stroke="#E9ECF6" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div style={styles.wrap}>
      {/* Speech bubble */}
      {showMessage && message && (
        <div style={styles.bubble}>
          <p style={styles.bubbleText}>{message}</p>
          <div style={styles.bubbleTail} />
        </div>
      )}

      {/* Mascot SVG */}
      <div className={getAnimationClass()} style={styles.mascotContainer}>
        <svg
          width="140"
          height="140"
          viewBox="0 0 120 120"
          style={{ filter: `drop-shadow(0 0 12px ${getGlowColor()}40)` }}
        >
          <defs>
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3E6BFF" />
              <stop offset="100%" stopColor="#7C5CFF" />
            </linearGradient>
            <linearGradient id="bodyGradHappy" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#33C481" />
              <stop offset="100%" stopColor="#5B8CFF" />
            </linearGradient>
            <linearGradient id="bodyGradWorried" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2C744" />
              <stop offset="100%" stopColor="#E8637A" />
            </linearGradient>
            <linearGradient id="bodyGradSad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8637A" />
              <stop offset="100%" stopColor="#8B3A5C" />
            </linearGradient>
            <radialGradient id="cheekGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF8FA3" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FF8FA3" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Body */}
          <circle
            cx="60"
            cy="60"
            r="52"
            fill={
              expression === "happy" || expression === "celebrate"
                ? "url(#bodyGradHappy)"
                : expression === "worried"
                ? "url(#bodyGradWorried)"
                : expression === "sad"
                ? "url(#bodyGradSad)"
                : "url(#bodyGrad)"
            }
            stroke="#171B2C"
            strokeWidth="2"
          />

          {/* Inner highlight */}
          <ellipse cx="60" cy="38" rx="30" ry="18" fill="rgba(255,255,255,0.08)" />

          {/* Cheeks */}
          <circle cx="32" cy="58" r="10" fill="url(#cheekGlow)" />
          <circle cx="88" cy="58" r="10" fill="url(#cheekGlow)" />

          {/* Eyebrows */}
          <g transform={getEyebrowRotation()}>
            <path
              d={`M 28 ${getEyebrowY()} Q 36 ${getEyebrowY() - 4} 44 ${getEyebrowY()}`}
              stroke="#E9ECF6"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={`M 76 ${getEyebrowY()} Q 84 ${getEyebrowY() - 4} 92 ${getEyebrowY()}`}
              stroke="#E9ECF6"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
          </g>

          {/* Eyes */}
          <g transform={`translate(0, ${getEyeY() - 44}) scale(1, ${getEyeScaleY()})`}>
            {/* Left eye */}
            <ellipse cx="42" cy="44" rx="9" ry="10" fill="#E9ECF6" />
            <circle cx="44" cy="42" r="3.5" fill="#0B0E1A" />
            <circle cx="45.5" cy="40.5" r="1.5" fill="#fff" />

            {/* Right eye */}
            <ellipse cx="78" cy="44" rx="9" ry="10" fill="#E9ECF6" />
            <circle cx="76" cy="42" r="3.5" fill="#0B0E1A" />
            <circle cx="77.5" cy="40.5" r="1.5" fill="#fff" />
          </g>

          {/* Mouth */}
          <path
            d={getMouthPath()}
            stroke="#E9ECF6"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Scanning goggles overlay */}
          {expression === "scanning" && (
            <>
              <rect x="28" y="34" width="28" height="18" rx="4" fill="rgba(94, 234, 212, 0.25)" stroke="#5EEAD4" strokeWidth="1.5" />
              <rect x="64" y="34" width="28" height="18" rx="4" fill="rgba(94, 234, 212, 0.25)" stroke="#5EEAD4" strokeWidth="1.5" />
              <line x1="56" y1="43" x2="64" y2="43" stroke="#5EEAD4" strokeWidth="1.5" />
              <line x1="30" y1="38" x2="54" y2="38" stroke="#5EEAD4" strokeWidth="0.8" opacity="0.6" />
              <line x1="66" y1="38" x2="90" y2="38" stroke="#5EEAD4" strokeWidth="0.8" opacity="0.6" />
            </>
          )}

          {/* Sparkles for celebrate */}
          {expression === "celebrate" && (
            <>
              <text x="12" y="30" fontSize="14" fill="#F2C744">✨</text>
              <text x="92" y="24" fontSize="12" fill="#7C5CFF">✨</text>
              <text x="8" y="70" fontSize="10" fill="#33C481">✨</text>
              <text x="96" y="78" fontSize="14" fill="#5B8CFF">✨</text>
            </>
          )}

          {/* Tear for sad */}
          {expression === "sad" && (
            <>
              <ellipse cx="34" cy="58" rx="3" ry="5" fill="#5B8CFF" opacity="0.7" />
              <circle cx="34" cy="65" r="2" fill="#5B8CFF" opacity="0.5" />
            </>
          )}

          {/* Antenna for scanning */}
          {expression === "scanning" && (
            <>
              <line x1="60" y1="8" x2="60" y2="-2" stroke="#5EEAD4" strokeWidth="2" />
              <circle cx="60" cy="-6" r="4" fill="#5EEAD4" opacity="0.8">
                <animate attributeName="opacity" values="0.8;0.3;0.8" dur="1s" repeatCount="indefinite" />
              </circle>
            </>
          )}
        </svg>

        {/* Minimize button */}
        <button onClick={toggleMinimize} style={styles.minimizeBtn}>
          −
        </button>
      </div>

      <style>{`
        @keyframes buddyBreathe {
          0%, 100% { transform: scale(1) translateY(0); }
          50% { transform: scale(1.02) translateY(-2px); }
        }
        @keyframes buddyHappy {
          0%, 100% { transform: scale(1) translateY(0) rotate(0deg); }
          25% { transform: scale(1.08) translateY(-6px) rotate(-3deg); }
          50% { transform: scale(1.05) translateY(-4px) rotate(2deg); }
          75% { transform: scale(1.08) translateY(-6px) rotate(-2deg); }
        }
        @keyframes buddyWorried {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        @keyframes buddySad {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(3px); }
        }
        @keyframes buddyScanning {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.03); }
        }
        @keyframes buddyCelebrate {
          0%, 100% { transform: translateY(0) scale(1); }
          25% { transform: translateY(-12px) scale(1.1) rotate(-5deg); }
          50% { transform: translateY(-8px) scale(1.08) rotate(5deg); }
          75% { transform: translateY(-12px) scale(1.1) rotate(-3deg); }
        }
        @keyframes buddyConfused {
          0%, 100% { transform: rotate(0deg); }
          33% { transform: rotate(-8deg); }
          66% { transform: rotate(8deg); }
        }
        @keyframes buddyGoodbye {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-3px) rotate(-5deg); }
          75% { transform: translateX(3px) rotate(5deg); }
        }
        @keyframes bubblePop {
          0% { opacity: 0; transform: scale(0.8) translateY(8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        .buddy-idle { animation: buddyBreathe 3s ease-in-out infinite; }
        .buddy-happy { animation: buddyHappy 0.8s ease-in-out infinite; }
        .buddy-worried { animation: buddyWorried 1.2s ease-in-out infinite; }
        .buddy-sad { animation: buddySad 2s ease-in-out infinite; }
        .buddy-scanning { animation: buddyScanning 0.6s ease-in-out infinite; }
        .buddy-celebrate { animation: buddyCelebrate 0.7s ease-in-out infinite; }
        .buddy-confused { animation: buddyConfused 1s ease-in-out infinite; }
        .buddy-goodbye { animation: buddyGoodbye 0.8s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .buddy-idle, .buddy-happy, .buddy-worried, .buddy-sad,
          .buddy-scanning, .buddy-celebrate, .buddy-confused, .buddy-goodbye {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  wrap: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    zIndex: 9999,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "10px",
    pointerEvents: "none",
  },
  mascotContainer: {
    position: "relative",
    pointerEvents: "auto",
    cursor: "pointer",
    transition: "transform 0.2s ease",
  },
  minimizeBtn: {
    position: "absolute",
    top: "-4px",
    right: "-4px",
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    background: "#171B2C",
    border: "1px solid #232945",
    color: "#7C86A8",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
    lineHeight: 1,
    opacity: 0,
    transition: "opacity 0.2s ease",
    pointerEvents: "auto",
  },
  bubble: {
    background: "#0D111E",
    border: "1px solid #232945",
    borderRadius: "14px",
    padding: "10px 16px",
    maxWidth: "220px",
    position: "relative",
    marginBottom: "4px",
    animation: "bubblePop 0.3s ease-out",
    boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
    pointerEvents: "none",
  },
  bubbleText: {
    margin: 0,
    fontSize: "13px",
    color: "#E9ECF6",
    lineHeight: 1.5,
    fontFamily: "'Inter', -apple-system, sans-serif",
  },
  bubbleTail: {
    position: "absolute",
    bottom: "-6px",
    right: "36px",
    width: "12px",
    height: "12px",
    background: "#0D111E",
    borderRight: "1px solid #232945",
    borderBottom: "1px solid #232945",
    transform: "rotate(45deg)",
  },
  minimizedWrap: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    zIndex: 9999,
  },
  minimizedBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
    filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.3))",
    transition: "transform 0.2s ease",
  },
};