import {React,useState} from 'react'
 import "./Form.css";

function New() {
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
        <Form className="log"onSubmit={handle}>
        <h1>Login Page</h1>
        Username : <input type='name' placeholder='Enter  Username'/><br/><br/>
        Password : <input type='password' placeholder='Enter password'/><br/><br/>
        
        
      
        <button type='submit' className="btn">Login</button>
        </Form>
      
    </div>
  )
}

export default New
