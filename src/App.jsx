import EmployeeComponent from "./components/EmployeeComponent"
import ListEmployeeComponent from "./components/ListEmployeeComponent"
import {BrowserRouter,Routes,Route} from 'react-router-dom'

function App() {
  return (
    <>
    <h1 className="bg-warning"  >Employee Management System</h1>
   <BrowserRouter>
    <Routes>
      <Route path="/employees" element={<ListEmployeeComponent/>} />
      <Route path="/" element={<ListEmployeeComponent/>} />
      <Route path="/add-employee" element={<EmployeeComponent/>}/>
    <Route path="/edit-employee/:id" element={<EmployeeComponent/>}/>
    </Routes>  
   </BrowserRouter>
     
    </>
  )
}

export default App
