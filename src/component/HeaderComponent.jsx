import { useNavigate } from 'react-router-dom';
import { logout, getUserName, getRole} from '../auth/AuthService';

export const HeaderComponent = () => {
  
    const navigate = useNavigate();
    const username = getUserName();
    const role = getRole();

    const handleLogout = () => {
    logout();
    navigate("/login"); // ← replace add
    }

    // Role badge colors
    const roleBadgeStyle = {
        ADMIN: { background: '#FEF3C7', color: '#92400E' },
        MANAGER: { background: '#DBEAFE', color: '#1E40AF' },
        EMPLOYEE: { background: '#D1FAE5', color: '#065F46' },
    };

    const badgeStyle = roleBadgeStyle[role] || { background: '#F3F4F6', color: '#374151' };

    return(

      <header style={styles.header}>
           <div style={styles.container}>
              {/* Left — Logo + Title */}
              <div style={styles.brand} onClick={() => navigate('/employees')}>
                  <span style={styles.logoIcon}>👥</span>
                    <div>
                        <span style={styles.brandName}>Employee Management</span>
                        <span style={styles.brandSub}>System</span>
                    </div>
              </div>

              {/* Right — User Info + Logout */}
              <div style={styles.rightSection}>

                {/* User Info */}
                    <div style={styles.userInfo}>
                        <div style={styles.avatar}>
                            {username?.charAt(0).toUpperCase()}
                        </div>
                        <div style={styles.userDetails}>
                            <span style={styles.username}>{username}</span>
                            <span style={{
                                ...styles.roleBadge,
                                background: badgeStyle.background,
                                color: badgeStyle.color,
                            }}>
                                {role}
                            </span>
                        </div>
                    </div>

                    {/* Divider */}
                    <div style={styles.divider} />
                    
                    {/* Logout */}
                    <button
                        style={styles.logoutBtn}
                        onClick={handleLogout}
                        onMouseEnter={e => e.currentTarget.style.background = '#FFF5F5'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                        🚪 Logout
                    </button>
              </div>
           </div>
      </header>
    )
  }

  const styles = {
    header: {
        background: '#1A202C',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brand: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        cursor: 'pointer',
    },
    logoIcon: {
        fontSize: '28px',
    },
    brandName: {
        fontSize: '16px',
        fontWeight: '700',
        color: 'white',
        display: 'block',
        lineHeight: 1.2,
        fontFamily: "'Segoe UI', sans-serif",
    },
    brandSub: {
        fontSize: '11px',
        color: '#718096',
        display: 'block',
        fontFamily: "'Segoe UI', sans-serif",
    },
    rightSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    userInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    avatar: {
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        background: '#2B6CB0',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '700',
        fontSize: '14px',
        fontFamily: "'Segoe UI', sans-serif",
    },
    userDetails: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
    },
    username: {
        fontSize: '13px',
        fontWeight: '600',
        color: 'white',
        fontFamily: "'Segoe UI', sans-serif",
    },
    roleBadge: {
        fontSize: '10px',
        fontWeight: '600',
        padding: '2px 8px',
        borderRadius: '20px',
        textAlign: 'center',
        fontFamily: "'Segoe UI', sans-serif",
    },
    divider: {
        width: '1px',
        height: '32px',
        background: '#2D3748',
    },
    logoutBtn: {
        background: 'transparent',
        color: '#FC8181',
        border: '1px solid #FC8181',
        borderRadius: '8px',
        padding: '8px 16px',
        fontSize: '13px',
        fontWeight: '500',
        cursor: 'pointer',
        fontFamily: "'Segoe UI', sans-serif",
        transition: 'background 0.15s',
    },
};