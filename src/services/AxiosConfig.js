import axios from "axios";
import { getToken,logout } from "../auth/AuthService";

const axiosInstance=axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
})

// Request Interceptor — Every request la auto token add
axiosInstance.interceptors.request.use(
    (config)=>{
        const token=getToken();
        if(token){
            config.headers.Authorization=`Bearer ${token}`;
        }
        return config;
    },
    (error)=>Promise.reject(error)
)

// Response Interceptor — Token expire check
axiosInstance.interceptors.response.use(
    (response)=>response,
    (error)=>{
        if(error.response?.status===401)
        {
            logout();
            window.location.href="/login";
        }
        return Promise.reject(error);
    }
)

export default axiosInstance;