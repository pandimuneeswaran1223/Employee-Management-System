import { useEffect, useState } from 'react';
import {  useNavigate } from 'react-router-dom';
import { getAllEmployees, deleteEmployee } from '../services/EmployeeService';
import { getRole } from '../auth/AuthService';

export const ListEmployeeComponents =()=>{

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const navigate = useNavigate();
    const role = getRole();

     useEffect(() => {
        fetchAllEmployees();
    }, [])

    const fetchAllEmployees = () => {
        setLoading(true);
        getAllEmployees()
            .then((response) => {
                setEmployees(response.data);
            })
            .catch(error => console.error(error))
            .finally(() => setLoading(false));
    };

    // Search filter
    const filteredEmployees = employees.filter(emp =>
        emp.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.designation?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete=(id)=>{
        deleteEmployee(id)
        .then(()=>{
            setDeleteConfirm(null)
            fetchAllEmployees();
        })
        .catch(error=>console.error(error));
    }

    //Role Badge color
    const getRoleBadge=(role)=>{
        const colors = {
            ADMIN: { bg: '#FEF3C7', color: '#92400E' },
            MANAGER: { bg: '#DBEAFE', color: '#1E40AF' },
            EMPLOYEE: { bg: '#D1FAE5', color: '#065F46' },
        };
        return colors[role] || { bg: '#F3F4F6', color: '#374151' };
    };

    return(
        <div style={styles.page}>

            {/* Header */}
            <div style={styles.pageHeader}>
                <div>
                    <h2 style={styles.pageTitle}>👥 Employee Management</h2>
                    <p style={styles.pageSubtitle}>
                        {filteredEmployees.length} employee{filteredEmployees.length !== 1 ? 's' : ''} found
                    </p>
                </div>

                {/* Add Button — ADMIN only */}
                {role ==='ADMIN' && (
                    <button 
                        style={styles.addBtn}
                        onClick={()=>navigate('/add-employee')}
                    >
                        + Add Employee
                    </button>
                )}
            </div>

            {/* Search Bar */}
            <div style={styles.searchWrapper}>
                <span style={styles.searchIcon}>🔍</span>
                <input 
                    type='text'
                    placeholder='Search by name, email, department...'
                    value={searchTerm}
                    onChange={(e)=>setSearchTerm(e.target.value)}
                    style={styles.searchInput}
                />
                {searchTerm && (
                    <button
                        style={styles.clearBtn}
                        onClick={()=>setSearchTerm('')}
                        > ✕ 
                    </button>
                )}
            </div>

                {/* Loading */}
                {loading ? (
                    <div style={styles.loadingWrapper}>
                        <p style={styles.loadingText}>Loading employees...</p>
                    </div>
                ): filteredEmployees.length === 0 ? (
                    <div style={styles.emptyWrapper}>
                        <p style={styles.emptyIcon}>📭</p>
                        <p style={styles.emptyText}>No employees found!</p>
                    </div>
                ):(
                    /* Table */
                    <div style={styles.tableWrapper}>
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.tableHead}>
                                    <th style={styles.th}>#</th>
                                    <th style={styles.th}>Name</th>
                                    <th style={styles.th}>Email</th>
                                    <th style={styles.th}>Department</th>
                                    <th style={styles.th}>Designation</th>
                                    <th style={styles.th}>Joined</th>
                                    <th style={styles.th}>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredEmployees.map((employee,index)=>(
                                    console.log(employee),
                                    <tr key={employee.id}
                                        style={styles.tableRow}
                                        onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'white'}
                                    > 
                                        <td style={styles.td}>{index + 1}</td>
                                        {/* Name + Avatar */}
                                        <td style={styles.td}>
                                            <div style={styles.nameWrapper}>
                                                <div style={styles.avatar}>
                                                    {employee.firstName?.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div style={styles.fullName}>
                                                        {employee.firstName} {employee.lastName}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        <td style={styles.td}>
                                            <span style={styles.email}>{employee.email}</span>
                                        </td>

                                        <td style={styles.td}>
                                            <span style={styles.badge}>
                                                {employee.department || '-'}
                                            </span>
                                        </td>

                                        <td style={styles.td}>
                                            {employee.designation || '-'}
                                        </td>

                                        <td style={styles.td}>
                                            {employee.dateOfJoining || '-'}
                                        </td>

                                        {/* Actions */}
                                        <td style={styles.td}>
                                            <div style={styles.actionWrapper}>

                                                {/* Edit button — Manager ku restriction add pannuvom */}
                                                {(role === 'ADMIN' || role === 'MANAGER') && (
                                                    <button
                                                        style={{
                                                            ...styles.editBtn,
                                                            // Manager ah na ADMIN/MANAGER employees ku
                                                            // Edit button disable pannuvom
                                                            opacity: (role === 'MANAGER' && 
                                                                    employee.userRole !== 'EMPLOYEE') ? 0.4 : 1,
                                                            cursor: (role === 'MANAGER' && 
                                                                    employee.userRole !== 'EMPLOYEE') ? 'not-allowed' : 'pointer',
                                                        }}
                                                        onClick={() => {
                                                            if (role === 'MANAGER' && employee.userRole !== 'EMPLOYEE') {
                                                                alert("You don't have permission to edit this employee!");
                                                                return;
                                                            }
                                                            navigate(`/update-employee/${employee.id}`, { replace: true });
                                                        }}
                                                    >
                                                        ✏️ Edit
                                                    </button>
                                                )}

                                                {/* Delete — ADMIN only */}
                                                {role === 'ADMIN' && (
                                                    <button
                                                        style={styles.deleteBtn}
                                                        onClick={() => setDeleteConfirm(employee.id)}
                                                    >
                                                        🗑️ Delete
                                                    </button>
                                                )}

                                                {/* Employee — Only view */}
                                                {role === 'EMPLOYEE' && (
                                                    <span style={styles.viewOnly}>
                                                        👁️ View Only
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Delete Confirm Modal */}
                {deleteConfirm && (
                    <div style={styles.modalOverlay}>
                        <div style={styles.modal}>
                            <p style={styles.modalIcon}>⚠️</p>
                            <h3 style={styles.modalTitle}>Delete Employee?</h3>
                            <p style={styles.modalText}>
                                This employee will be deactivated. Are you sure?
                            </p>
                            <div style={styles.modalButtons}>
                                <button
                                    style={styles.cancelModalBtn}
                                    onClick={() => setDeleteConfirm(null)}
                                >
                                    Cancel
                                </button>
                                <button
                                    style={styles.confirmDeleteBtn}
                                    onClick={() => handleDelete(deleteConfirm)}
                                >
                                    Yes, Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}
          
        </div>
    )
}


const styles = {
    page: {
        padding: '2rem',
        fontFamily: "'Segoe UI', sans-serif",
        background: '#F8FAFC',
        minHeight: '100vh',
    },
    pageHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem',
    },
    pageTitle: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#1A202C',
        margin: 0,
    },
    pageSubtitle: {
        fontSize: '14px',
        color: '#718096',
        margin: '4px 0 0',
    },
    addBtn: {
        background: '#2B6CB0',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        padding: '10px 20px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    searchWrapper: {
        position: 'relative',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
    },
    searchIcon: {
        position: 'absolute',
        left: '12px',
        fontSize: '16px',
    },
    searchInput: {
        width: '100%',
        height: '44px',
        border: '1px solid #E2E8F0',
        borderRadius: '8px',
        padding: '0 40px',
        fontSize: '14px',
        background: 'white',
        outline: 'none',
        boxSizing: 'border-box',
    },
    clearBtn: {
        position: 'absolute',
        right: '12px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: '#718096',
        fontSize: '16px',
    },
    loadingWrapper: {
        textAlign: 'center',
        padding: '4rem',
    },
    loadingText: {
        color: '#718096',
        fontSize: '16px',
    },
    emptyWrapper: {
        textAlign: 'center',
        padding: '4rem',
    },
    emptyIcon: {
        fontSize: '48px',
        margin: '0 0 1rem',
    },
    emptyText: {
        color: '#718096',
        fontSize: '16px',
    },
    tableWrapper: {
        background: 'white',
        borderRadius: '12px',
        border: '1px solid #E2E8F0',
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    tableHead: {
        background: '#F7FAFC',
    },
    th: {
        padding: '12px 16px',
        textAlign: 'left',
        fontSize: '12px',
        fontWeight: '600',
        color: '#4A5568',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        borderBottom: '1px solid #E2E8F0',
    },
    tableRow: {
        borderBottom: '1px solid #F7FAFC',
        transition: 'background 0.15s',
        background: 'white',
    },
    td: {
        padding: '14px 16px',
        fontSize: '14px',
        color: '#2D3748',
        verticalAlign: 'middle',
    },
    nameWrapper: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    avatar: {
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        background: '#EBF4FF',
        color: '#2B6CB0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '700',
        fontSize: '14px',
    },
    fullName: {
        fontWeight: '600',
        color: '#1A202C',
    },
    email: {
        color: '#4A5568',
        fontSize: '13px',
    },
    badge: {
        background: '#EBF4FF',
        color: '#2B6CB0',
        padding: '3px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '500',
    },
    actionWrapper: {
        display: 'flex',
        gap: '8px',
        alignItems: 'center',
    },
    editBtn: {
        background: '#EBF4FF',
        color: '#2B6CB0',
        border: 'none',
        borderRadius: '6px',
        padding: '6px 12px',
        fontSize: '13px',
        fontWeight: '500',
        cursor: 'pointer',
    },
    deleteBtn: {
        background: '#FFF5F5',
        color: '#E53E3E',
        border: 'none',
        borderRadius: '6px',
        padding: '6px 12px',
        fontSize: '13px',
        fontWeight: '500',
        cursor: 'pointer',
    },
    viewOnly: {
        color: '#A0AEC0',
        fontSize: '13px',
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
    },
    modal: {
        background: 'white',
        borderRadius: '16px',
        padding: '2rem',
        width: '100%',
        maxWidth: '380px',
        textAlign: 'center',
        boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
    },
    modalIcon: {
        fontSize: '48px',
        margin: '0 0 1rem',
    },
    modalTitle: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#1A202C',
        margin: '0 0 0.5rem',
    },
    modalText: {
        fontSize: '14px',
        color: '#718096',
        margin: '0 0 1.5rem',
    },
    modalButtons: {
        display: 'flex',
        gap: '12px',
        justifyContent: 'center',
    },
    cancelModalBtn: {
        background: '#F7FAFC',
        color: '#4A5568',
        border: '1px solid #E2E8F0',
        borderRadius: '8px',
        padding: '10px 24px',
        fontSize: '14px',
        fontWeight: '500',
        cursor: 'pointer',
    },
    confirmDeleteBtn: {
        background: '#E53E3E',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        padding: '10px 24px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
    },
};