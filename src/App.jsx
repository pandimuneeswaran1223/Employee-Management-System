import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { ListEmployeeComponents } from './component/ListEmployeeComponents'
import { BrowserRouter,Navigate,Route,Routes } from 'react-router-dom'
import { FooterComponent } from './component/FooterComponent'
import { HeaderComponent } from './component/HeaderComponent'
import { EmployeeComponent } from './component/EmployeeComponent'
import ProtectedRoute from './component/ProtectedRoute'
import Login from './component/Login'
import ResetPassword from './component/ResetPassword'
import SessionActive from './component/SessionActive';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>

        <Routes>

          {/* Public Routes — Token vendam */}
          <Route path='/login' element={<Login></Login>}></Route>
          <Route path='/reset-password' element={<ResetPassword></ResetPassword>}></Route>
          <Route path='/session-active' element={<SessionActive />} />

          {/* Protected Routes — Token vendum */}
          {/* home page */}
          <Route path='/' element={
            <ProtectedRoute>
                <HeaderComponent></HeaderComponent>
                <ListEmployeeComponents/>
                <FooterComponent></FooterComponent>
            </ProtectedRoute>
          }/>

          {/* List of employees page */}
          <Route path='/employees' element={
            <ProtectedRoute>
              <HeaderComponent></HeaderComponent>
              <ListEmployeeComponents/>
              <FooterComponent></FooterComponent>
            </ProtectedRoute> 
          }> </Route>

          {/* Add a Emploee */}
          <Route path='/add-employee' element={
            <ProtectedRoute>
              <HeaderComponent></HeaderComponent>
              <EmployeeComponent />
              <FooterComponent></FooterComponent>
            </ProtectedRoute>
          }> </Route>


          {/* Update employee */}
          <Route path='/update-employee/:id' element={
            <ProtectedRoute>
              <HeaderComponent></HeaderComponent>
              <EmployeeComponent />
              <FooterComponent></FooterComponent>
            </ProtectedRoute>
          }> </Route>

          <Route path='*' element={<Navigate to={"/login"} replace></Navigate>}></Route>
          
        </Routes>

      </BrowserRouter>
    </>
  )
}
export default App
