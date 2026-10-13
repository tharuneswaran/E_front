import React, { useState } from "react";
import { useEffect } from "react";
const Dynamic =()=>{
    function test(e){

    }
    const[count,setcount]=useState(0)
    const[val,setvalue]=useState(0)
   //useEffect(()=>{console.log("test")},[])
   // useEffect(()=>{console.log("test")},[val])
    useEffect(()=>{console.log("every")})

    return(
        <>
        Hi this is Dynamic page
        <button onClick={() =>setcount(count+1)}>click</button>
                <button onClick={() =>setvalue(val+1)}>click</button>

        </>
    )
}
export default Dynamic