import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Login.css";
function Login() {
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const handleLogin=()=>{
        console.log(email,password)
    }
  return (
    <div className="login-container">
        <div className="login-box">
            <h1>Task Tide</h1>
            <h3 className="para">To-Do List Management System</h3>
            <input type="email"placeholder="Enter Email"onChange={(e)=>setEmail(e.target.value)}/><br/>
                        <input type="password"placeholder="Enter Password"onChange={(e)=>setPassword(e.target.value)}/><br/>
                        <button onClick={handleLogin}>Login</button>
                        
                         <div className="login-link">
                            <p>
                                 Don't have account?
            <Link to="/register"> Register</Link>
                            </p>
                            </div>             
        </div>
    </div>
  );
}

export default Login;