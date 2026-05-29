import axios from "axios";

const AUTH_REST_API_BASE_URL = 
    import.meta.env.VITE_AUTH_BASE_URL || "http://localhost:8080/api/auth";
    
//login 
const login=(logindata)=>{
    return axios.post(AUTH_REST_API_BASE_URL+"/login",logindata);
}

//save data
const saveAuthData=(data)=>{
    localStorage.setItem("token",data.token);
    localStorage.setItem("role",data.role);
    localStorage.setItem("userName",data.userName);
    localStorage.setItem("isPasswordReset", data.isPasswordReset);
}

//getters
const getToken=()=>localStorage.getItem("token")
const getRole=()=>localStorage.getItem("role")
const getUserName=()=>localStorage.getItem("userName")
const isPasswordReset=()=>localStorage.getItem("isPasswordReset"==="true")


//logout
const logout=()=>{
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    localStorage.removeItem("userName")
    localStorage.removeItem("isPasswordReset")
}


//logged in 
const isLoggedIn=()=>{
    const token=localStorage.getItem("token");
    return !!token;
}


//Password reset
const resetPassword=(resetData)=>{
return axios.post(AUTH_REST_API_BASE_URL+"/reset-password",resetData);
}

export {
    login,
    saveAuthData,
    getToken,
    getRole,
    getUserName,
    isPasswordReset,
    logout,
    isLoggedIn,
    resetPassword
}