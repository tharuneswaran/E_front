import React, { useEffect,useState } from 'react'
import axios from 'axios'
import Paper from '@mui/material/Paper';
import { Box, Typography, TextField, Chip, Divider } from '@mui/material';

const Useresite=()=> {

    const[order,setOrder]=useState([])

    useEffect(()=>{
        axios.get("http://localhost:5000/products")
        .then((res)=>setOrder((res.data)))
    },[])

    // const filtered=order.filter((item)=>item.orderid.toString().includes(search))


 return (

        <>
        {
          order.map((i)=>{
            return(
              <di>
                <p>{i.Proname}</p>
                <p>{i.Proprice}</p>
                <p>{i.Qty}</p>
              </di>
            )
          })
        }
        
        </>
 )
}
export default Useresite
//    <Box sx={{background:'#edf2ff',minHeight:'100vh',p:3}}>

//      <Typography variant="h4" fontWeight="bold" color="primary" textAlign="center">
//        📦 Order Tracking
//      </Typography>