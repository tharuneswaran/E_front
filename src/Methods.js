/*import React from "react";
import { useState } from "react";

const Methods =()=>{

const arr=[1,2,3,4,5]


  const a =  arr.pop()
   console.log(arr)

   const b =arr.push(11)
   console.log(arr)

   arr.shift()
   console.log(arr)

   arr.unshift(0)
   console.log(arr)

   arr.splice(0,2)
   console.log(arr)
   
    arr.splice(0,2,18)
   console.log(arr)

   const arr1=arr.filter(function(i){
    return i===11
})
console.log(arr1)

const arr2=arr.map(function(r){
    return r*2
}
)
console.log(arr2) 

const sum=arr2.reduce((arr,cur)=>{
    return (arr+cur)
})
console.log(sum)
return(
    <>
{arr.map((i)=>{
    return(
        <>
        {i}
        </>
    )
})}
    </>
)
    
   

}

export default Methods;*/
import {React,useState} from 'react';
import './ModalBox.css';
import gobi from './asset/accordino.jpeg';

function ModalBox() {

    const[modal,setModal]=useState(false)
    
  return (
    <>
    {/* <div>ModalBox</div>
    <button className='confirm' onClick={()=>setModal(true)}>Confirm</button>
   
    {modal?<div className='modal'>
        <spam>Are you sure,Do you want to continue ?</spam>
        <button className='ok' onClick={()=>setModal(false)}>OK</button>
    </div> : ""} */}

    <div className='modal' >
      <button className='cursor'>x</button>
      <h3 className='Head'>Secure all your devices</h3>
      <p style={{textAlign:"center"}}>Ensure your mobile phone,laptop and other devices are protected online</p>
      <button className='btn'>Purchase Premium</button>
    
    </div>
  </>
  )
}

export default ModalBox