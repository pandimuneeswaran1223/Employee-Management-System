import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { ListEmployeeComponents } from './component/ListEmployeeComponents'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import { FooterComponent } from './component/FooterComponent'
import { HeaderComponent } from './component/HeaderComponent'
import { EmployeeComponent } from './component/EmployeeComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
          <HeaderComponent></HeaderComponent>

        <Routes>
          <Route path='/' element={ <ListEmployeeComponents/>}> </Route>
          <Route path='/employees' element={ <ListEmployeeComponents/>}></Route>
          <Route path='/add-employee' element={<EmployeeComponent></EmployeeComponent>}></Route>

        {/* http://localhost:3000/update-employee/1 */}
          <Route path='/update-employee/:id' element={<EmployeeComponent></EmployeeComponent>}></Route>
        </Routes>
         
          <FooterComponent></FooterComponent>
      </BrowserRouter>
    </>
  )
}
export default App
