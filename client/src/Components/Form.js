
import React, { useEffect, useState } from 'react';
import '../App.css';
import axios from 'axios';


const Form = () => {
    const [form,setForm]=useState({
        name:"",
        email:"",
        employeeID:"",
        joiningDate:""
    })
    const [user,setUser]=useState([])
    const handleChange=(e)=>{
        setForm({...form,
            [e.target.name]:e.target.value
        })
    }
    const [error,setError]=useState({})
    const validation=()=>{
        let newError={};
        if(!/^[A-Za-z ]{4,}$/.test(form.name.trim()))
        {
            newError.name="Minimum 4 characters; only letters and spaces."
        }
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
        {
            newError.email="Must be in a valid email format."
        }
        if(!/^\d{6}$/.test(form.employeeID.trim()))
        {
            newError.employeeID="Must contain exactly 6 numeric digits."
        }
        const today=new Date().toISOString().split("T")[0];

        if(!form.joiningDate || form.joiningDate>today)
        {
            newError.joiningDate="Cannot be a future date."
        }
        setError(newError)
        return Object.keys(newError).length === 0;
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
                    if(!validation())
            {
                return;
            }
        try{

                const res=await axios.post('https://form-validation-with-sorting-data.onrender.com/api/add',form)
            alert(res.data.message);
             setForm({
            name: "",
            email: "",
            employeeID: "",
            joiningDate: ""
        });
            
            

        getUser();
        }
        catch(error){
            alert("Error in Adding User")
        }

    }
    const getUser=async()=>{
            try{
                const res=await axios.get('https://form-validation-with-sorting-data.onrender.com/api/view')
                setUser(res.data);
            }
            catch(error){
                alert("error in Data fetching")
            }
        }
    useEffect(()=>{
        getUser()
    },[])
    const converDate = (date) => {
    return new Date(date);
}
    const sortdate=()=>{
        const sd=[...user].sort(
            (a,b)=>converDate(a.joiningDate)-converDate(b.joiningDate)
        )
        setUser(sd)
    }
    const sortmost=()=>{
        const sd=[...user].sort(
            (a,b)=>converDate(b.joiningDate)-converDate(a.joiningDate)
        )
        setUser(sd)
    }
  return (
    <div className="page-container">

      <h1>Employee Management</h1>
      <p className="subtitle">Manage your employee records</p>

      <div className="content-container">

        {/* Employee Form */}
        <div className="form-container">
          <h2>Add New Employee</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input type="text" name='name' value={form.name} onChange={handleChange} placeholder="Enter employee name" />
            </div>
            <p>{error.name}</p>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name='email' value={form.email} onChange={handleChange} placeholder="Enter email address" />
            </div>
            <p>{error.email}</p>
            <div className="form-group">
              <label>Employee ID</label>
              <input type="text" name='employeeID' value={form.employeeID} onChange={handleChange} placeholder="Enter employee ID" />
            </div>
            <p>{error.employeeID}</p>
            <div className="form-group">
              <label>Joining Date</label>
              <input type="date" name='joiningDate' value={form.joiningDate} onChange={handleChange}/>
            </div>
            <p>{error.joiningDate}</p>
            <button type="submit">Add User</button>
          </form>
        </div>

        {/* Employee Table */}
        
        <div className="table-container">
        <div className="sort-buttons">
        <button className="sort-btn date-btn" onClick={sortdate}>Sort Date Wise</button>
        <button className="sort-btn recent-btn" onClick={sortmost}>Sort Most Recent</button>
    </div>
          <h2>Employee List</h2>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Employee ID</th>
                <th>Joining Date</th>
              </tr>
            </thead>

            <tbody>
                {user.map((u)=>(
                    <tr>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.employeeID}</td>
                <td>{new Date(u.joiningDate).toLocaleDateString('en-GB')}</td>
              </tr>
                ))}
              
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default Form;
