import React, { useEffect, useState } from 'react'
import { deleteEmployee, listEmployees } from '../services/EmployeeService'
import {useNavigate} from 'react-router-dom'
const ListEmployeeComponent = () => {

  const [employees,setEmployees]=useState([])

  const navigator=useNavigate();

  useEffect(()=>{
    getAllEmployees();
    },[])

    function getAllEmployees()
    {
      listEmployees().then(response=>setEmployees(response.data));
    }
  // const empData=[
  //   {
  //     id:101,
  //     name:"Suresh",
  //     tech:"Java",
  //     salary:56000
  //   },
  //    {
  //     id:102,
  //     name:"Ramesh",
  //     tech:"Python",
  //     salary:61000
  //   },
  //    {
  //     id:103,
  //     name:"Anuj",
  //     tech:"Java",
  //     salary:68000
  //   }
  // ]
  
  function updateEmployee(id)
  {
     alert("hi")
     navigator(`/edit-employee/${id}`)
  }

  function removeEmployee(id)
  {
    console.log(id);
    deleteEmployee(id).then(response=>{getAllEmployees()}).catch(error=>console.log(error))
    
  }
  return (
  <>
  <h1 className='bg-primary'>Employee List</h1>
   <div className='container'>
  <button onClick={()=>navigator('/add-employee')} className='btn btn-primary'>Add New Employee</button>
    <table className='table table-striped table-bordered table-hover'>
     <thead className='table-info'>
     <tr>
      <th>Id</th><th>Name</th><th>City</th><th>Salary</th><th>Actions</th>
     </tr>
    </thead>
    <tbody>
        {
          employees.map(employee=>
            <tr key={employee.id}>
              <th>{employee.id}</th>
              <th>{employee.name}</th>
              <th>{employee.city}</th>
              <th>{employee.salary}</th>
              <th>
                <buton className="btn btn-primary" onClick={()=>updateEmployee(employee.id)}>Edit</buton>
                  <buton className="btn btn-danger" onClick={()=>removeEmployee(employee.id)} style={{marginLeft:'10px'}}>Delete</buton>
              </th>
            </tr>
          )
        }

    </tbody>
    </table>

   </div>
   </>

  )
}

export default ListEmployeeComponent