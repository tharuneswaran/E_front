import React from "react";
import { useState } from "react";
const Edit =()=>{
    const [open,setopen]=useState(false)
    return(
        <>
        <button className="btn"onClick={()=>setopen(!open)}>...</button>
        {open &&
        <div className="banner">
             <span>Documentation</span>
             <span>Archived Release</span>
            
        </div>
        }
        </>
    )
}
export default Edit