import { useNavigate, useParams } from "react-router-dom"
import { getRole } from "../auth/AuthService";
import { useEffect } from "react";
import { createEmployee, getEmployee, updateEmployee } from "../services/EmployeeService";
import { useState } from "react";


export const EmployeeComponent=()=>{

    const {id} = useParams();
    const navigate =useNavigate();
    const role=getRole();

    // Employee fields
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [department, setDepartment] = useState('');
    const [phone, setPhone] = useState('');
    const [designation, setDesignation] = useState('');
    const [dateOfJoining, setDateOfJoining] = useState('');

    // User account fields — Only create time
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [userRole, setUserRole] = useState('EMPLOYEE');

    // Errors
    const [errors, setErrors] = useState({});
    
    const [serverError, setServerError] = useState('');

    // Edit mode ah na — existing data load pannrom
    useEffect(()=>{
        if(id){
            getEmployee(id).then((response)=>{
                const emp=response.data;
                setFirstName(emp.firstName || '')
                setLastName(emp.lastName || '')
                setEmail(emp.email || '');
                setDepartment(emp.department || '');
                setPhone(emp.phone || '');
                setDesignation(emp.designation || '');
                setDateOfJoining(emp.dateOfJoining || '');
            }).catch(error => {
                console.error(error);
                navigate('/employees', { replace: true });
            });
        }
    },[id]);

    
    // Validation
    const validateForm=()=>{
        const newErrors={};
        
        if (!firstName.trim()) newErrors.firstName = 'First name is required';
        if (!lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!email.trim()) newErrors.email = 'Email is required';
        if (!department.trim()) newErrors.department = 'Department is required';
        if (!phone?.trim()) newErrors.phone = 'Phone is required';
        if (!designation.trim()) newErrors.designation = 'Designation is required';

        // Create time — user fields validate pannrom
         if (!id) {
            if (!userName.trim()) newErrors.userName = 'Username is required';
            if (!password.trim()) newErrors.password = 'Password is required';
            if (password.length < 6) newErrors.password = 'Minimum 6 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const saveOrUpdateEmployee=(e)=>{
        e.preventDefault();
        setServerError('');
        if(!validateForm()) return;

        if(id){
            // Update — EmployeeDto format
            const employeeDto = {firstName, lastName, email,department, 
                phone, designation,dateOfJoining};
            updateEmployee(id,employeeDto)
            .then(()=>navigate('/employees'))
            .catch((error)=>console.error(error));    
        }else{
            // Create — EmployeeCreateRequest format
            const employeeCreateRequest = {
                employeeDetails: {
                    firstName, lastName, email,
                    department, phone, designation,
                    dateOfJoining
                },
                userDetails: {
                    userName,
                    password,
                    role: userRole
                }
            };
            createEmployee(employeeCreateRequest)
                .then(() => navigate('/employees'))
                .catch(error => {
                        setServerError(
                            error.response?.data?.message || "Failed to create employee!"
                        );
                    });
        }
    }

    return (
        <div className="container">
            <br></br><br></br>
            <div className="row">
                <div className="card col-md-8 offset-md-2">
                    <h2 className="text-center mt-3">
                        {id?'Update Employee' : 'Add Employee'}
                    </h2>
                    <div className="card-body">
                        <form onSubmit={saveOrUpdateEmployee}>

                            {/* Row 1 — First + Last Name */}
                            <div className="row">
                                <div className="form-group mb-2 col-md-6">
                                    <label className="form-label">First Name</label>
                                    <input 
                                        type="text"
                                        placeholder="Enter first name"
                                        value={firstName}
                                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                                        onChange={(e)=>setFirstName(e.target.value)}
                                    />
                                    {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
                                </div>

                                <div className="form-group mb-2 col-md-6">
                                    <label className="form-label">Last Name</label>
                                    <input 
                                        type="text"
                                        placeholder="Enter last name"
                                        value={lastName}
                                        className={`form-control ${errors.lastName?'is-invalid':''}`}
                                        onChange={(e)=>setLastName(e.target.value)}
                                    />
                                    {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                                </div>
                            </div>

                            {/* Row 2 — Email + Phone */}
                            <div className="row">
                                <div className="form-group mb-2 col-md-6">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        placeholder="Enter email"
                                        value={email}
                                        className={`form-control ${errors.email?'is-invalid':''}`}
                                        onChange={(e)=>setEmail(e.target.value)}
                                    />
                                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                </div>
                                <div className="form-group mb-2 col-md-6">
                                    <label className="form-label">Phone</label>
                                    <input 
                                        type="text"
                                        placeholder="Enter phone number"
                                        value={phone || ''} 
                                        className={`form-control ${errors.phone ? 'is-invalid':''}`}
                                        onChange={(e) => {setPhone(e.target.value);}}  
                                    />
                                    {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                                </div>
                            </div>

                            {/* Row 3 — Department + Designation */}
                            <div className='row'>
                                <div className='form-group mb-2 col-md-6'>
                                    <label className='form-label'>Department</label>
                                    <input
                                        type='text'
                                        placeholder='Enter department'
                                        value={department}
                                        className={`form-control ${errors.department ? 'is-invalid' : ''}`}
                                        onChange={(e) => setDepartment(e.target.value)}
                                    />
                                    {errors.department &&
                                        <div className='invalid-feedback'>{errors.department}</div>}
                                </div>

                                <div className='form-group mb-2 col-md-6'>
                                    <label className='form-label'>Designation</label>
                                    <input
                                        type='text'
                                        placeholder='Enter designation'
                                        value={designation}
                                        className={`form-control ${errors.designation ? 'is-invalid' : ''}`}
                                        onChange={(e) => setDesignation(e.target.value)}
                                    />
                                    {errors.designation &&
                                        <div className='invalid-feedback'>{errors.designation}</div>}
                                </div>
                            </div>

                            {/* Row 4 — Date of Joining */}
                            <div className='form-group mb-2'>
                                <label className='form-label'>Date of Joining</label>
                                <input
                                    type='date'
                                    value={dateOfJoining}
                                    className='form-control'
                                    onChange={(e) => setDateOfJoining(e.target.value)}
                                />
                            </div>
                            

                            {/* User Account Fields — Only Create time, Only ADMIN */}
                            {!id && role === 'ADMIN' && (
                                <>
                                    <hr />
                                    <h5 className='mt-2'>Login Account Details</h5>

                                    {/* Row 5 — Username + Password */}
                                    <div className='row'>
                                        <div className='form-group mb-2 col-md-6'>
                                            <label className='form-label'>Username</label>
                                            <input
                                                type='text'
                                                placeholder='Enter username'
                                                value={userName}
                                                className={`form-control ${errors.userName ? 'is-invalid' : ''}`}
                                                onChange={(e) => setUserName(e.target.value)}
                                            />
                                            {errors.userName &&
                                                <div className='invalid-feedback'>{errors.userName}</div>}
                                        </div>

                                        <div className='form-group mb-2 col-md-6'>
                                            <label className='form-label'>Temporary Password</label>
                                            <input
                                                type='password'
                                                placeholder='Enter temporary password'
                                                value={password}
                                                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                            {errors.password &&
                                                <div className='invalid-feedback'>{errors.password}</div>}
                                        </div>
                                    </div>

                                    {/* Role */}
                                    <div className='form-group mb-2'>
                                        <label className='form-label'>Role</label>
                                        <select
                                            className='form-control'
                                            value={userRole}
                                            onChange={(e) => setUserRole(e.target.value)}
                                        >
                                            <option value='EMPLOYEE'>Employee</option>
                                            <option value='MANAGER'>Manager</option>
                                            <option value='ADMIN'>Admin</option>
                                        </select>
                                    </div>
                                </>
                            )}

                            {/* Server Error */}
                            {serverError && (
                                <div className='alert alert-danger mt-2'>
                                    {serverError}
                                </div>
                            )}

                            <button
                                type='submit'
                                className='btn btn-success mt-3'>
                                {id ? 'Update Employee' : 'Add Employee'}
                            </button>

                            <button
                                type='button'
                                className='btn btn-secondary mt-3 ms-2'
                                onClick={() => navigate('/employees')}>
                                Cancel
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    )

}