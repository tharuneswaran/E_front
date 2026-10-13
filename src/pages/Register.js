import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Register.css"
function Register() {
    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const[role,setRole]=useState("")

    const handleRegister =()=>{
        console.log(name,email,password,role)
    }
  return (
    <div className="register-container" >
        <div className="register-box">
      <h1> TaskTide Register</h1>
      <input type="text"placeholder="Enter Name" onChange={(e)=>setName(e.target.value)}/><br/>
      <input type="email"placeholder="Enter Email" onChange={(e)=>setEmail(e.target.value)}/><br/>
      <input type="password"placeholder="Enter Password"onChange={(e)=>setPassword(e.target.value)}/>
      <select onChange={(e)=>setRole(e.target.value)}>
        <option value=""disabled selected>Select Role</option>
        <option value="Student">Student</option>
        <option value="admin">Admin</option>
      </select>
      <button onClick={handleRegister}>Register</button>
      <div className="register-link">
        <p>
            Already have account?
            <Link to="/">Login</Link>
        </p>

      </div>
    </div>
    </div>
  );
}

export default Register;