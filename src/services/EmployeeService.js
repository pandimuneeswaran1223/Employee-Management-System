import axiosInstance from "./AxiosConfig";

const EMPLOYEE_API_BASE_URL ="/employees"

//Get All employees 
const getAllEmployees=()=>{
    return axiosInstance.get(EMPLOYEE_API_BASE_URL);
}

// Get employee by id
const getEmployee=(id)=>{
    return axiosInstance.get(`${EMPLOYEE_API_BASE_URL}/${id}`)
}

// Create employee — EmployeeCreateRequest format
const createEmployee=(employeeCreateRequest)=>{
    return axiosInstance.post(EMPLOYEE_API_BASE_URL,employeeCreateRequest)
}
  
// Update employee — EmployeeDto format
const updateEmployee=(id, employeeDto)=>{
    return axiosInstance.put(`${EMPLOYEE_API_BASE_URL}/${id}`,employeeDto)
}

// Soft delete employee
const deleteEmployee=(id)=>{
    return axiosInstance.delete(`${EMPLOYEE_API_BASE_URL}/${id}`)
}


export {
    getAllEmployees,
    getEmployee,
    createEmployee,
    updateEmployee,
    deleteEmployee
}