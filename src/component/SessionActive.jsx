import { useNavigate } from "react-router-dom";
import { logout, getUserName, getRole } from "../auth/AuthService";

const SessionActive = () => {
    const navigate = useNavigate();
    const username = getUserName();
    const role = getRole();

    const handleContinue = () => {
        navigate('/employees', { replace: true });
    };

    const handleSwitchAccount = () => {
        logout(); // localStorage clear
        navigate('/login', { replace: true }); // Forward disabled!
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>

                <div style={styles.iconWrapper}>
                    <span style={styles.icon}>🔐</span>
                </div>

                <h2 style={styles.title}>Session Active</h2>
                <p style={styles.subtitle}>
                    You are already logged in as
                </p>

                {/* User Info */}
                <div style={styles.userInfo}>
                    <div style={styles.avatar}>
                        {username?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p style={styles.username}>{username}</p>
                        <p style={styles.role}>{role}</p>
                    </div>
                </div>

                {/* Buttons */}
                <div style={styles.btnGroup}>
                    <button
                        style={styles.continueBtn}
                        onClick={handleContinue}>
                        ▶ Continue
                    </button>
                    <button
                        style={styles.switchBtn}
                        onClick={handleSwitchAccount}>
                        🔄 Switch Account
                    </button>
                </div>

                <p style={styles.note}>
                    Switching account will logout current session.
                </p>

            </div>
        </div>
    );
};

export default SessionActive;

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
        maxWidth: "400px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
        textAlign: "center",
    },
    iconWrapper: {
        width: "64px",
        height: "64px",
        background: "#EBF4FF",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 1rem",
    },
    icon: {
        fontSize: "28px",
    },
    title: {
        fontSize: "22px",
        fontWeight: "700",
        color: "#1A202C",
        margin: "0 0 8px",
    },
    subtitle: {
        fontSize: "14px",
        color: "#718096",
        margin: "0 0 1.5rem",
    },
    userInfo: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        background: "#F7FAFC",
        border: "1px solid #E2E8F0",
        borderRadius: "12px",
        padding: "12px 16px",
        marginBottom: "1.5rem",
        textAlign: "left",
    },
    avatar: {
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        background: "#2B6CB0",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "700",
        fontSize: "18px",
        flexShrink: 0,
    },
    username: {
        fontSize: "15px",
        fontWeight: "600",
        color: "#1A202C",
        margin: 0,
    },
    role: {
        fontSize: "12px",
        color: "#718096",
        margin: 0,
    },
    btnGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        marginBottom: "1rem",
    },
    continueBtn: {
        height: "44px",
        background: "#2B6CB0",
        color: "white",
        border: "none",
        borderRadius: "8px",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
    },
    switchBtn: {
        height: "44px",
        background: "white",
        color: "#E53E3E",
        border: "1px solid #E53E3E",
        borderRadius: "8px",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
    },
    note: {
        fontSize: "11px",
        color: "#A0AEC0",
        margin: 0,
    },
};