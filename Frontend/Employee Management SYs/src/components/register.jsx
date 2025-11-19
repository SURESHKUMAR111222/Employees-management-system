    import React,{useEffect, useState} from 'react';
    import { deleteEmployee, listEmployees } from '../services/employeeService'
    import { useNavigate } from 'react-router-dom';
    const Register = () => {
        const[ employees,setEmployees]= useState([])

        const navigator = useNavigate();
    
        useEffect(()=>{
            getAllEmployee();
        },[] )

        function getAllEmployee(){
        listEmployees().then((respone) =>{
            setEmployees   (respone.data)
        }).catch(err =>{
            console.log(err);    
        })
    }
        function addNewEmployee(){
            navigator('/add-employee')
        }

            function updateEmployee(id){
            navigator(`/update-employee/${id}`)
        }

            function removeEmployee(id){
            console.log(id);
            deleteEmployee(id).then((response) =>{
            getAllEmployee();
            }).catch(error =>{
                console.error(error);
            })
        }
        return (
            <div className="container mt-5"  >
                  <div className="custom-card">
                <h2 className="text-center mb-4 text-primary fw-bold">LIST OF EMPLOYEES</h2>
           
            <button className='AddBtn btn btn-primary mb-3 text-end' onClick={addNewEmployee}>
                 <i class="bi bi-person-fill-add"></i>   Add New Employee
            </button>
           
            <table  className="table table-striped table-bordered align-middle shadow custom-table">
                    <thead className="table-dark text-center">
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone Number</th>
                            <th>Role</th>
                            <th>Hiredate</th>
                            <th>Salary</th> 
                            <th>Update & delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            employees.map(employee =>
                                <tr key={employee.id}>
                                    <td> {employee.id}</td>
                                    <td>{employee.employeeName}</td>
                                    <td>{employee.email}</td>
                                    <td>{employee.phoneNumber}</td>
                                    <td>{employee.role}</td>
                                    <td>{employee.hireDate}</td>
                                    <td>{employee.salary}</td>
                                    <td style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <button className='btn btn-info btn-sm mb-2'  onClick={() => updateEmployee(employee.id)} > <i className="bi bi-arrow-repeat"></i>   Update </button>
                            <button  className='btn btn-danger btn-sm' onClick={() => removeEmployee(employee.id)} ><i className="bi bi-trash"></i>  Delete</button>
                            </td>
                                    
                         </tr>)
                        }
                    </tbody>
                </table>
            </div>
           </div>
            
            
        );
    }
    export default Register;
