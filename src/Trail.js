import {React, useState } from 'react'
import'./Trail.css';

const Trail =()=>{
  const[value,setValue]=useState(0);
  
  const obj=[{
      name:"phone",
        price:5000
    },{
        name:"laptop",
        price:40000
    
  }]

  function inc(){
    setValue(value+5000)
  }
  function dec(){
    setValue(value-40000)
  }
  

  return(
    <>
    <div className='count_app'>Shopping Cart</div>
    <div className='lap'>Laptop  , computet,  tab</div>
    <div className='count_val'>{value}</div>

  <div className='but_grp'>
    <button className='but_inc' onClick={inc}>+ High Qualitu</button>
    <button className='but_reset'onClick={()=>setValue(0)}>Reset</button>
    <button className='but_dec' onClick={dec}>- Low Quality</button>
  </div>
    </>
  )
}
export default Trail
