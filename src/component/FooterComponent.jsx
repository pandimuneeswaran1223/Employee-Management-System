export const FooterComponent = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={styles.footer}>
            <div style={styles.container}>

                {/* Left — Brand */}
                <div style={styles.brand}>
                    <span style={styles.logoIcon}>👥</span>
                    <span style={styles.brandName}>Employee Management System</span>
                </div>

                {/* Center — Copyright */}
                <div style={styles.copyright}>
                    <span>© {currentYear} APCreations. All rights reserved.</span>
                </div>

                {/* Right — Version */}
                <div style={styles.version}>
                    <span style={styles.versionBadge}>v1.0.0</span>
                </div>

            </div>
        </footer>
    );
};

const styles = {
    footer: {
        background: '#1A202C',
        borderTop: '1px solid #2D3748',
        marginTop: 'auto',
        fontFamily: "'Segoe UI', sans-serif",
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '1.2rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brand: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    logoIcon: {
        fontSize: '18px',
    },
    brandName: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#A0AEC0',
    },
    copyright: {
        fontSize: '12px',
        color: '#718096',
        textAlign: 'center',
    },
    version: {
        display: 'flex',
        alignItems: 'center',
    },
    versionBadge: {
        background: '#2D3748',
        color: '#718096',
        fontSize: '11px',
        padding: '3px 10px',
        borderRadius: '20px',
        fontWeight: '500',
    },
};