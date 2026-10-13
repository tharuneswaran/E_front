import React, { useState } from "react";

const Profile =()=>{
    function Profile(){
        const[value,setvalue]= useState({
            name:"Tharunes",
            email:"tharunes@gmail.com",
            settings:{theme:"light",if:"true"}

        })
    }
    return(
        <>
        <div className="wl">
            <h1>Welcome,Tharun</h1>
               
        </div>

        </>
    )
}
export default Profile