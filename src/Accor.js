import React, { useState } from 'react'

const Accor=()=> {
    const[open,setOpen]=useState("null")
    const accor=[
        {id:1,title:"Accordian1",para:"Paragraph1"},
        {id:2,title:"Accordian2",para:"Paragraph2"}
    ]
    function handleId(id){
        setOpen(open===id ? null:id)
    }
  return (
    <>
    {accor.map((res)=>{
      return(
        <>
        <p className='head' onClick={()=>handleId(res.id)}>{res.title}</p>
        {open == res.id ? <p>{res.para}</p>:" "}
        </>
      )
    })}
    </>
  )
}

export default Accor
