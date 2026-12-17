import React, { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const OrderTracking =()=> {
  const [orders,setOrders]=useState([])
  const[search,setSearch]=useState("")
  useEffect(()=>{
    axios.get("http://localhost:5000/")
    .then((res) =>setOrders([res.data]))
  },[])
  console.log(orders)  
  const filteredValue = orders.filter((item)=>item.orderid.toString().includes(search))
  const posting = () =>{
    axios.post("http://localhost:5000/contact",
     {
      "Name":"Tharun",
      "Dept":"CSE"
     }
    )
  }
  return (
    <div>
      <input onChange={(e) => setSearch(e.target.value)}></input>
      {
        filteredValue.map((i)=>{
          return(
            <>
             <h1>{i.orderprice}</h1>

            </>
          )
        })
        
      }
      <button onClick={posting}>Post</button>
      
    </div>
  )
}

export default OrderTracking