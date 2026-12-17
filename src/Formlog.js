import {React,useState} from 'react'
 import './Formlog.css';
 import TextField from '@mui/material/TextField';

function Formlog() {
     const [username, setUsername] = useState("");
      const [Password, setPassword] = useState("");
       const [message, setMessage] = useState("");
     function handle(e){
           e.preventDefault();
           if (username ==="gmailTest" && Password === "admin123") {
      setMessage("Login successful");
      
    } else {
      setMessage("Invalid username");
      
    }
     }
    
  return (
    <div>
        <form className="log"onChange={handle}>
        <h1>Login Page</h1>
        Username : 
        <TextField id="filled-basic" label="Username" variant="filled" type='name' placeholder='Enter  Username'/><br/>
        Password : 
         <TextField id="filled-basic" label="Password" variant="filled" type='name' placeholder='Enter  Password'/><br></br>
        <button type='submit' className="btn"  aria-label="fingerprint" color="secondary">Login</button>
     
        </form>
      
    </div>
  )
}

export default Formlog