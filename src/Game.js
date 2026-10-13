import React from "react";
import "./Game.css"
import { useState } from "react";
const Game =()=>{
    return(
        <center>
            <div>
                <form className="for">
                    
                <div><h1 className="title">Empires</h1></div>
                🆔<input type="user"placeholder="Username"/><br/>
                📩<input type="email" placeholder="Email"/><br/>
                🔐<input type="password" placeholder="Password"/><br/>
                <button className="btn_login" onClick={Game}>Login</button><br/>
                <a href="#"className="forget">Forget Password? </a>
                
                <p className="t2">Do you have account Already</p>
                <button className="btn_signup"onClick={Game}>Singin</button>
                
                
          
                 </form>
            </div>
        </center>

    )
}
export default Game