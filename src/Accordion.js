import react, { useState } from "react";
import './Accordion.css'
 const Accordion =()=>{
    const [open,setOpen]=useState(null)
  
    const accor=[ 
        {id:1,title:"accordion 1",para:"paragraph 1"},
        {id:2,title:"accordion 2",para:"paragraph 2"}
    ]
    function handleId(id){
        console.log(id)
        setOpen(id)
    }
   
    return(
<>
{
    accor.map((res)=>{
        return(
            <>
            <p className="head" onClick={()=>handleId(res.id)}>{res.title}</p>
        
            {open == res.id ?<p>{res.para}</p> :""}
             


            </>
        )
    })
}
</>

    )
 }
 export default Accordion