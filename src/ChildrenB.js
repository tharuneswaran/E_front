import React from "react";
const ChildrenB=({trail:{roll}})=>{
    return(
        <div>
        <h1 style={{color:"purple"}}>ChildrenB</h1>
        <h2>data from ChildrenA.js :{roll}</h2>
        </div >
    )
}
export default ChildrenB
