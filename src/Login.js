import React from "react";
import { Link } from "react-router-dom";

function UserLogin() {

  return (

    <div>

      <h1>TASK TIDE</h1>
      <h2>User Login</h2>

      <input type="email" placeholder="Email" />
      <br/><br/>

      <input type="password" placeholder="Password" />
      <br/><br/>

      <button>Login</button>

      <p>
        New User? <Link to="/user-register">Register</Link>
      </p>

      <p>
        Admin? <Link to="/admin-login">Admin Login</Link>
      </p>

    </div>

  );

}

export default UserLogin;