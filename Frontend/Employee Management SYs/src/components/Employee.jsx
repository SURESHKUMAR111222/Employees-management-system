import {useEffect, useState} from 'react'

import { useNavigate,useParams} from 'react-router-dom';
import { createEmployee,getEmployee,updateEmployee } from '../services/employeeService';

function Employee() { 
    const[employeeName,setemployeeName]=useState("");
    const[email,setEmail]=useState("");
     const[phoneNumber,setphoneNumber]=useState("");
    const[role,setrole]=useState("");
    const[hireDate,sethireDate]=useState("");
    const[salary,setsalary]=useState("");
     
   
    const { id }=useParams();  
    const [errors,setErrors]=useState({
      employeeName:"",
      email:"",
      phoneNumber:"",
      role:"",
      hireDate:"",
      salary:""

    })

    const navigator = useNavigate();

    useEffect(() =>{
      if(id){
        getEmployee(id).then((response) =>{
          setemployeeName(response.data.employeeName);
          setEmail(response.data.email);
          setphoneNumber(response.data.phoneNumber);
           setrole(response.data.role);
          sethireDate(response.data.hireDate);
          setsalary(response.data.salary);
        }).catch(error => console.error(error))
      }
    },[id])

    function saveOrUpdateEmployee(e){
      e.preventDefault(); 

      if(validateForm()){
      
       const employee = {
      employeeName,
      email,
      phoneNumber,
      role,
      hireDate,
      salary
            };

      console.log(employee);

      if(id){
         updateEmployee(id,employee).then((response)  =>{
           console.log(response.data)
           navigator('/employees')
         }).catch(error =>{
          console.error(error);
         })
      }

      else{
        createEmployee(employee).then((response) =>{
          console.log(response.data)
         navigator("/employees")
        }).catch(error => console.error(error))
       } 
      }

     

    }
   
    function validateForm(){

      let valid=true;
      const errorsCopy={...errors};

      if(employeeName.trim()){ 
        errorsCopy.employeeName="";
      }
      else{
        errorsCopy.employeeName="employeeName is required";
        valid=false;
      }
      if(email.trim()){
        errorsCopy.email="";
      }
      else{
        errorsCopy.email="Email is required";
        valid=false;
      }
       
      if(phoneNumber.trim()){
        errorsCopy.phoneNumber="";
      }
      else{
        errorsCopy.phoneNumber="phoneNumber is required";
        valid=false;
      }
      if(role.trim()){
        errorsCopy.role="";
      }
      else{
        errorsCopy.role="role is required";
        valid=false;
      }
      if(hireDate.trim()){
        errorsCopy.hireDate="";
      }
      else{
        errorsCopy.hireDate="hireDate is required";
        valid=false;
      }
      if(salary){
        errorsCopy.salary="";
      }
      else{
        errorsCopy.salary="salary is required";
        valid=false;
      }
      setErrors(errorsCopy);
      return valid;
    } 

    function pageTitle(){
      
      if(id){   
        return  <h2 className='text-center'>Update Employee</h2>
      }
      else{
          return  <h2 className='text-center'>Add Employee</h2>
      }
    }

  return (
    <div>
        <div className='container'>
            <br /> <br />
             <div className='row'>

               <div className='card col-md-6 offset-md-3 offset-md-3'>
                 {
                 pageTitle()
                 }
                 <div className='card-body'>
                    
                    <form action="">
                        <div className='form-group mb-2'>

                            <label className='form-label'>Employee Name:</label>
                            <input type="text" placeholder='Enter Employee Name' 
                            name='EmployeeName' value={employeeName}

                            className={`form-control ${errors.employeeName ? 'is-invalid':''}`}
                         
                            onChange={(e) =>  setemployeeName(e.target.value)}/> 

                            {errors.employeeName && <div className='invalid-feeback'> 
                            {errors.employeeName} </div>}

                        </div>


                         <div className='form-group mb-2'>

                            <label className='form-label'>Email:</label>
                            
                            <input type="text" placeholder='Enter Employee Email' 
                            name='email' value={email} 
                            className={`form-control ${errors.email ? 'is-invalid':''}`}
                            onChange={(e) =>setEmail(e.target.value)}/> 

                               {errors.email && <div className='invalid-feeback'> 
                              {errors.email} </div>}
                               
                        </div>

                        <div className='form-group mb-2'>

                            <label className='form-label'>phoneNumber:</label>
                            <input type="tel" placeholder='65-4849-4564' 
                            name='phonenumber' value={phoneNumber}
                             className={`form-control ${errors.phoneNumber ? 'is-invalid':''}`}
                            onChange={(e) =>   setphoneNumber(e.target.value)}/> 

                               {errors.phoneNumber && <div className='invalid-feeback'> 
                              {errors.phoneNumber} </div>}
                               
                        </div>

                        <div className='form-group mb-2'>

                            <label className='form-label'>Role:</label>
                            <input type="text" placeholder='Enter the role' 
                            name='Role' value={role}
                             className={`form-control ${errors.role ? 'is-invalid':''}`}
                            onChange={(e) =>   setrole(e.target.value)}/> 

                               {errors.role && <div className='invalid-feeback'> 
                              {errors.role} </div>}
                               
                        </div>

                        <div className='form-group mb-2'>

                            <label className='form-label'>Hiredate:</label>
                            <input type="date" placeholder='hiredate' 
                            name='hiredate' value={hireDate}
                             className={`form-control ${errors.hireDate ? 'is-invalid':''}`}
                            onChange={(e) =>   sethireDate(e.target.value)}/> 

                               {errors.hireDate && <div className='invalid-feeback'> 
                              {errors.hireDate} </div>}
                               
                        </div>

                        <div className='form-group mb-2'>

                            <label className='form-label'>salary:</label>
                            <input type="number" placeholder='Enter the salary' 
                            name='salary' value={salary}
                             className={`form-control ${errors.salary ? 'is-invalid':''}`}
                            onChange={(e) =>   setsalary(e.target.value)}/> 

                               {errors.salary && <div className='invalid-feedback'> 
                              {errors.salary} </div>}
                               
                        </div>

                        <button className='btn btn-success w-100 mt-3' onClick={saveOrUpdateEmployee}> Submit ✔</button>

                    </form>

                 </div>

               </div>

             </div>
        </div>
    </div>
  )
}

export default Employee