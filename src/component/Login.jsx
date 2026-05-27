import { use, useState } from "react";
import { useNavigate } from "react-router-dom"
import { login, saveAuthData, isLoggedIn} from "../auth/AuthService";
import { useEffect } from "react";


const Login=()=>{
    const navigate =useNavigate();
    const[formData,setFormData]=useState({
        userName:"",
        password:""
    })
    const[showPassword,setShowPassword]=useState(false)
    const[error,setError]=useState("")
    const[loading,setLoading]=useState(false)

    useEffect(() => {
        if (isLoggedIn()) {
            navigate('/session-active', { replace: true }); // ← session-active page!
        }
    }, []);

    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
        setError("")
    }

    const handleSubmit=async (e)=>{
        e.preventDefault();
        if(!formData.userName || !formData.password)
        {
            setError("Please enter both username and password.")
            return;
        }

        setLoading("true");

        try {
            const response=await login(formData);

            saveAuthData(response.data);

            if (!response.data.isPasswordReset) {
                navigate("/reset-password"); // ← replace add
            } else {
                navigate("/employees"); // ← replace add
            }          
        } catch (error) {
            setError(error.response?.data?.message || "Invalid username or password.")
        } finally {
            setLoading(false);
        }
    }

    return(
        <div style={styles.page}>
            <div style={styles.card}>

              {/* Title */}
              <div style={styles.header}>
                <div style={styles.logoWrapper}>
                    <span style={styles.logoIcon}>👥</span>
                </div>
                <h1 style={styles.title}>Employee Management</h1>
                <p style={styles.subtitle}>Sign in to your account</p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} style={styles.form}>

                {/* UserName */}
                <div style={styles.field}>
                    <label htmlFor="userName" style={styles.label}>Username</label>
                    <input 
                        id="userName"
                        name="userName"
                        type="text"
                        placeholder="Enter your username"
                        value={formData.userName}
                        onChange={handleChange}
                        style={styles.input}
                        autoComplete="username"
                        autoFocus
                    />
                </div>

                {/* Password */}
                <div style={styles.field}>
                    <label htmlFor="password" style={styles.label}>Password</label>
                    <div style={styles.passwordWrapper}>
                        <input 
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            style={{ ...styles.input, paddingRight: "20px", MsRevealButton: "none", 
                                // Browser default eye hide pannuvom:
                                className:"hide-password-reveal",
                                }}
                            autoComplete="current-password"
                        />
                        {/*<button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={styles.eyeBtn}
                                aria-label={showPassword ? "Hide password" : "Show password"}>
                                    {showPassword ? "🙈" : "👁️"}
                        </button>*/}
                    </div>
                </div>
                {/* Error */}
                {error && <p style={styles.error}>{error}</p>}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    style={{ ...styles.btn, opacity: loading ? 0.7 : 1,cursor: loading ? "not-allowed" : "pointer",}}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                </button>

              </form>

               {/* Footer note */}
                <p style={styles.footerNote}>
                    Contact your administrator if you forgot your credentials.
                </p>

            </div>
        </div>
    )
};

export default Login;

const styles = {
    page: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #EBF4FF 0%, #F4F6F9 100%)",
        fontFamily: "'Segoe UI', sans-serif",
        padding: "1rem",
    },
    card: {
        background: "#ffffff",
        borderRadius: "16px",
        border: "1px solid #E2E8F0",
        padding: "2.5rem 2rem",
        width: "100%",
        maxWidth: "420px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
    },
    header: {
        marginBottom: "2rem",
        textAlign: "center",
    },
    logoWrapper: {
        width: "56px",
        height: "56px",
        background: "#EBF4FF",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 1rem",
    },
    logoIcon: {
        fontSize: "24px",
    },
    title: {
        fontSize: "22px",
        fontWeight: "700",
        color: "#1A202C",
        margin: "0 0 6px",
    },
    subtitle: {
        fontSize: "14px",
        color: "#718096",
        margin: 0,
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "1.2rem",
    },
    field: {
        display: "flex",
        flexDirection: "column",
        gap: "6px",
    },
    label: {
        fontSize: "13px",
        fontWeight: "500",
        color: "#4A5568",
    },
    input: {
        height: "44px",
        border: "1px solid #CBD5E0",
        borderRadius: "8px",
        padding: "0 12px",
        fontSize: "14px",
        color: "#2D3748",
        background: "#FAFAFA",
        outline: "none",
        width: "100%",
        boxSizing: "border-box",
        transition: "border-color 0.2s",
        WebkitAppearance: "none",
    },
    passwordWrapper: {
        position: "relative",
    },
    eyeBtn: {
        position: "absolute",
        right: "10px",
        top: "50%",
        transform: "translateY(-50%)",
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "16px",
        padding: "0",
        lineHeight: 1,
    },
    error: {
        fontSize: "13px",
        color: "#E53E3E",
        background: "#FFF5F5",
        border: "1px solid #FED7D7",
        borderRadius: "6px",
        padding: "8px 12px",
        margin: 0,
    },
    btn: {
        height: "44px",
        background: "#2B6CB0",
        color: "#ffffff",
        border: "none",
        borderRadius: "8px",
        fontSize: "15px",
        fontWeight: "600",
        transition: "background 0.2s",
        marginTop: "0.3rem",
    },
    footerNote: {
        fontSize: "12px",
        color: "#A0AEC0",
        textAlign: "center",
        marginTop: "1.5rem",
        marginBottom: 0,
    },
};