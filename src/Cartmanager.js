import logo from './logo.svg';
import React from "react";
import axios from "axios";
import { useState } from "react";
 function Cartmanager(){
    const[product,setproduct]=useState([])
    axios.get("http://localhost:5040/")
    .then(res=> setproduct(res.data))

    return(
        <>
        <center><h1 style={{color:"red"}}>Shopping Cart</h1></center>
        {
            product.map((i)=>{
                return(
                         <div style={{border:"2px solid black",width:"100%",height:"180px",marginBottom:"10px",backgroundColor:"blue"}}>
             <div style={{paddingLeft:"22px",paddingBottom:"22px"}}>
            <h3>{i.id}</h3>
            <h3>{i.name}</h3>
            <h3>${i.price}</h3>
            <p>{i.inStock}</p>
            <p style={{color:"green"}}>{i.availabilityStatus}</p>
            <button style={{backgroundColor:"lightblue",borderRadius:"5px"}}>Add USB Cable</button>

          </div>

                    </div>
                )
            })
        }
        </>
    )
 }
 export default Cartmanager