// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function Signup() {
//     const router = useRouter();

//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");

//     async function signupUser() {
//         const response = await fetch("http://127.0.0.1:5000/signup", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//                 name,
//                 email,
//                 password,
//             }),
//         });

//         const data = await response.json();

//         if (data.status === "success") {
//             alert("Registration Successful!");
//             router.push("/login");
//         } else {
//             alert(data.message);
//         }
//     }

//     return (
//         <main
//             style={{
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//                 height: "100vh",
//             }}
//         >
//             <div
//                 style={{
//                     width: "350px",
//                     padding: "25px",
//                     border: "1px solid #ddd",
//                     borderRadius: "10px",
//                 }}
//             >
//                 <h2>Sign Up</h2>

//                 <input
//                     type="text"
//                     placeholder="Name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     style={{ width: "100%", padding: "10px", marginTop: "15px" }}
//                 />

//                 <input
//                     type="email"
//                     placeholder="Email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     style={{ width: "100%", padding: "10px", marginTop: "15px" }}
//                 />

//                 <input
//                     type="password"
//                     placeholder="Password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     style={{ width: "100%", padding: "10px", marginTop: "15px" }}
//                 />

//                 <button
//                     onClick={signupUser}
//                     style={{
//                         width: "100%",
//                         padding: "10px",
//                         marginTop: "20px",
//                         background: "green",
//                         color: "white",
//                         border: "none",
//                         cursor: "pointer",
//                     }}
//                 >
//                     Sign Up
//                 </button>
//                 <p style={{ marginTop: "15px", textAlign: "center" }}>
//                     Already have an account?{" "}
//                     <a
//                         href="/login"
//                         style={{
//                             color: "#0070f3",
//                             textDecoration: "none",
//                             fontWeight: "bold",
//                         }}
//                     >
//                         Login
//                     </a>
//                 </p>
//             </div>
//         </main>
//     );
// }


"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import EyeOpen from "../assets/EyeOpen";
import EyeShut from "../assets/EyeShut";

export default function Signup() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);

    async function signupUser() {
        if (!name || !email || !password) {
            alert("Please fill in all fields");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("http://127.0.0.1:5000/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (data.status === "success") {
                alert("Registration Successful!");
                router.push("/login");
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error(error);
            alert("Cannot connect to backend");
        } finally {
            setLoading(false);
        }
    }

    return (
      <main style={styles.page}>
        <style>{`
                .ss-input {
                    color-scheme: dark;
                    caret-color: #E9ECF6;
                    background-color: #12162A !important;
                    border: 1px solid #232945 !important;
                    color: #E9ECF6 !important;
                }
                .ss-input::selection {
                    background: #2F6BFF;
                    color: #fff;
                }
                .ss-input:-webkit-autofill,
                .ss-input:-webkit-autofill:hover,
                .ss-input:-webkit-autofill:focus {
                    -webkit-text-fill-color: #E9ECF6 !important;
                    -webkit-box-shadow: 0 0 0px 1000px #12162A inset !important;
                    box-shadow: 0 0 0px 1000px #12162A inset !important;
                    transition: background-color 9999s ease-in-out 0s;
                }
                .ss-input:focus {
                    border-color: #3E6BFF !important;
                }
            `}</style>
        <div style={styles.card}>
          <div style={styles.brand}>
            <div style={styles.brandMark} />
            <span style={styles.brandText}>ScanLink</span>
          </div>

          <h2 style={styles.title}>Create your account</h2>
          <p style={styles.subtitle}>
            Sign up to start scanning URLs and QR codes for risk.
          </p>

          <label style={styles.fieldLabel}>Name</label>
          <input
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            spellCheck={false}
            className="ss-input"
            style={styles.input}
          />

          <label style={styles.fieldLabel}>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            spellCheck={false}
            className="ss-input"
            style={styles.input}
          />

          <label style={styles.fieldLabel}>Password</label>
          <div
            style={styles.input_container}
            className="relative flex items-center justify-between focus-within:border-[#3E6BFF] focus-within:ring-1 focus-within:ring-[#3E6BFF]"
          >
            <input
              type={showPass ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && loginUser()}
              autoComplete="current-password"
              spellCheck={false}
              className="outline-none! focus:outline-none! focus:ring-0! border-none! w-full pr-10 bg-transparent text-inherit"
              //style={styles.input}
            />
            {showPass === true ? (
              <button
                type="button"
                className="absolute right-3 flex items-center justify-center cursor-pointer"
                onClick={() => {
                  setShowPass(false);
                }}
              >
                <EyeShut className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                className="absolute right-3 flex items-center justify-center cursor-pointer"
                onClick={() => {
                  setShowPass(true);
                }}
              >
                <EyeOpen className="w-5 h-5" />
              </button>
            )}
          </div>

          <button
            onClick={signupUser}
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>

          <p style={styles.footerText}>
            Already have an account?{" "}
            <a href="/login" style={styles.link}>
              Login
            </a>
          </p>
        </div>
      </main>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#05070F",
        fontFamily:
            "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        padding: "20px",
    },
    card: {
        width: "100%",
        maxWidth: "380px",
        padding: "32px",
        background: "#0D111E",
        border: "1px solid #171B2C",
        borderRadius: "16px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
    },
    brand: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginBottom: "28px",
    },
    brandMark: {
        width: "18px",
        height: "18px",
        borderRadius: "5px",
        background: "linear-gradient(135deg, #3E6BFF, #7C5CFF)",
    },
    brandText: {
        fontSize: "16px",
        color: "#8992B3",
        fontWeight: 600,
        letterSpacing: "0.2px",
    },
    title: {
        fontSize: "24px",
        fontWeight: 700,
        color: "#E9ECF6",
        margin: "0 0 6px",
    },
    subtitle: {
        fontSize: "14px",
        color: "#7C86A8",
        margin: "0 0 26px",
    },
    fieldLabel: {
        display: "block",
        fontSize: "12px",
        color: "#7C86A8",
        marginBottom: "8px",
        fontWeight: 600,
    },
    input: {
        width: "100%",
        padding: "11px 14px",
        marginBottom: "18px",
        background: "#12162A",
        border: "1px solid #232945",
        borderRadius: "9px",
        color: "#E9ECF6",
        fontSize: "16px",
        outline: "none",
        boxSizing: "border-box",
    },
    input_container: {
        width: "100%",
        padding: "11px 14px",
        marginBottom: "18px",
        background: "#12162A",
        border: "1px solid #232945",
        borderRadius: "9px",
        color: "#E9ECF6",
        fontSize: "16px",
        outline: "none",
        boxSizing: "border-box",
    },
    button: {
        width: "100%",
        padding: "12px",
        marginTop: "6px",
        background: "#2F6BFF",
        color: "#fff",
        border: "none",
        borderRadius: "9px",
        fontSize: "14px",
        fontWeight: 600,
    },
    footerText: {
        marginTop: "20px",
        textAlign: "center",
        fontSize: "13px",
        color: "#7C86A8",
    },
    link: {
        color: "#5B8CFF",
        textDecoration: "none",
        fontWeight: 600,
    },
};