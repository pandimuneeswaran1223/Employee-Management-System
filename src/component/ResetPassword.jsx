import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserName, resetPassword, logout, isLoggedIn, isPasswordReset } from "../auth/AuthService";



const ResetPassword=()=>{
    const navigate=useNavigate();
    const [formData,setFormdata]=useState({
        userName:getUserName(),
        oldPassword:"",
        newPassword:"",
        confirmPassword:""
    })
    const[error,setError]=useState("");
    const[loading,setLoading]=useState(false);

    useEffect(() => {
        if (!isLoggedIn()) {
            navigate('/login', { replace: true });
            return;
        }
        if (isPasswordReset()) {
            navigate('/employees', { replace: true });
            return;
        }
    }, []);

    const handleChange=(e)=>{
        setFormdata({...formData,[e.target.name]:e.target.value})
        setError("");
    }
    const handleSubmit= async (e)=>{
        e.preventDefault();
        if(!formData.oldPassword || !formData.newPassword || !formData.confirmPassword)
        {
            setError("All fields are required!");
            return;
        }

        if(formData.newPassword !==formData.confirmPassword)
        {
            setError("New password and confirm password do not match!")
            return;
        }

        if(formData.newPassword.length<6)
        {
            setError("Password must be above 6 characters!");
            return;
        }

        setLoading(true);
        try {
            await resetPassword({
                userName:formData.userName,
                oldPassword:formData.oldPassword,
                newPassword:formData.newPassword
            });
            logout();
            navigate("/login"); // ← replace add
        } catch (error) {
            setError(error.response?.data?.message||"Password reset failed!")
        }finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h1 style={styles.title}>Reset Password</h1>
                    <p style={styles.subtitle}>First login — Please reset your password!</p>
                </div>
                <form onSubmit={handleSubmit} style={styles.form}>

                    {/* Old Password */}
                    <div style={styles.field}>
                        <label style={styles.label}>Current Password</label>
                        <input 
                            name="oldPassword"
                            type="password"
                            placeholder="Enter current password"
                            value={formData.oldPassword}
                            onChange={handleChange}
                            style={styles.input}
                        />
                    </div>

                    {/* New Password */}
                    <div style={styles.field}>
                        <label style={styles.label}>New Password</label>
                        <input 
                            name="newPassword"
                            type="password"
                            placeholder="Enter new password"
                            value={formData.newPassword}
                            onChange={handleChange}
                            style={styles.input}
                         />
                    </div>

                    {/* Confirm Password */}
                    <div style={styles.field}>
                        <label style={styles.label}>Confirm Password</label>
                        <input
                            name="confirmPassword"
                            type="password"
                            placeholder="Enter Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            style={styles.input}
                         />
                    </div>
                    {error && <p style={styles.error}>{error}</p>}
                    <button
                        type="submit"
                        disabled={loading}
                        style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }}>
                            {loading ? "Resetting..." : "Reset Password"}
                    </button>

                </form>
            </div>
        </div>
    )
}
export default ResetPassword;

const styles = {
    page: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#F4F6F9",
        fontFamily: "'Segoe UI', sans-serif",
        padding: "1rem",
    },
    card: {
        background: "#ffffff",
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        padding: "2.5rem 2rem",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
    },
    header: {
        marginBottom: "2rem",
        textAlign: "center",
    },
    title: {
        fontSize: "22px",
        fontWeight: "600",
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
        height: "42px",
        border: "1px solid #CBD5E0",
        borderRadius: "8px",
        padding: "0 12px",
        fontSize: "14px",
        color: "#2D3748",
        background: "#FAFAFA",
        outline: "none",
        width: "100%",
        boxSizing: "border-box",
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
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        marginTop: "0.3rem",
    },
};