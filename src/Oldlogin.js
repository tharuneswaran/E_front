import React from "react";

const Login =()=>{
    return(
        <center>
        <div>
        <h2>Sing in With email</h2>
        <p>
            Make a database with json and document with this login 
        </p>
        <form className="for">
        
            Ⓜ️<input type="email" placeholder="Enter your email "/><br/><br/>
           🔐<input type="password" placeholder="Enter your password"/><br/><br/>
    
                <button className="but">Login</button><br/><br/>
    
                <a href="#"className="forget">Forget Password? </a>
                  </form>
        </div>
        </center>
    );
}
export default Login