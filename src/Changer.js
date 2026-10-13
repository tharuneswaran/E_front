import React from "react";
import './Changer.css'
import { useState } from "react";
const Changer =()=>{
    const [count,setcount]=useState(true);
      
   
     const[open,setOpen]=useState(false);

    function toggle(){
        setOpen(open==true ? false : true)
    }
    return(
        <center>
       
           <div style={{backgroundColor :open ? "red" : "green",height:"100vh"}}>

        <span onClick={toggle}>{open ? "trur" : "false"}</span>        
    </div>
        <div>
            
            <h1>Backgroundchanger
            </h1>
            <div className={count?"box-white":"box-dark"}>d</div>
            
                <button onClick={Changer}className="btn_counter">DarkWhite</button><br/>
            

        </div>
       
        </center>
    )
}
export default Changer