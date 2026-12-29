import React, { useState } from 'react'
import {Form, useNavigate,useParams} from 'react-router-dom'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService'
import { useEffect } from 'react'


const EmployeeComponent = () => {
     const [name,setName]=useState('')
     const [city,setCity]=useState('')
     const [salary,setSalary]=useState('')
    
      const navigate = useNavigate();
      const {id}=useParams();
 
      useEffect(()=>{
        if(id)
        {
          getEmployee(id).then(response=>{
            setName(response.data.name);
            setCity(response.data.city);
            setSalary(response.data.salary);
          }).catch(error=>{console.log(error)})
        } 


      },[id])

    function saveOrUpdateEmployee(e)
    {
     const employee={name,city,salary}
      e.preventDefault();
     if(id)
     {
        alert("Update")
        updateEmployee(id,employee).then(response=>{
        console.log(response.data);
        navigate('/employees')
       }).catch(error=>{console.log(error)})
       
     }
     else
     {
     alert("Insert") 
     console.log(employee)
     createEmployee(employee).then(response=>console.log(response));
     navigate('/employees')
     }
    } 
    function pageTitle()
    {
      if(id)
      { 
       return  <h1 className='text-center'>Update Employee Form</h1>
      }
      else{
       return  <h1 className='text-center'>New Employee Form</h1>
      }
    }
 
    return (
        <div className='container'>
        {
          pageTitle()
        }
        <form>
  <div className="mb-3 mt-3">
    <label htmlFor="name" className="form-label">Name:</label>
    <input type="text" className="form-control" placeholder="Enter Name" name="name" value={name} onChange={(e)=>setName(e.target.value)} />
  </div>
 
  <div className="mb-3 mt-3">
    <label htmlFor="city" className="form-label">City:</label>
    <input type="text" className="form-control" placeholder="Enter city" name="city" value={city}  onChange={(e)=>setCity(e.target.value)} />
   </div>
 
  <div className="mb-3 mt-3">
    <label htmlFor="salary" className="form-label">Salary:</label>
    <input type="text" className="form-control" placeholder="Enter Salary" name="salary" value={salary} onChange={(e)=>setSalary(e.target.value)} />
   </div>
 
 
  <button type="submit"  onClick={saveOrUpdateEmployee}  className="btn btn-primary">Submit</button>
</form>
    </div>
  )
}
    export default EmployeeComponent