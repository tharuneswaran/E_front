import {react,useState} from "react";
import "./Project.css"
 const Project =()=> {
    const [value,setValue] = useState(false);
    const[input,setInput] = useState("Your data Wiill be visible")
    const [email,setEmail] = useState("")
    const [age,setAge]= useState("")
     function inc() {
       // setValue(value === 0?1:0)
//if(value==0){
  //      setValue(1)
    //   }else{
      //  setValue(0)
       //}
       setValue(!value)

     }
    // console.log(value)
    //function getdata(e){
      //  console.log(e.target.value)

    //}
    function register(e){
        setInput(e.target.value)

    }
   
    function handlesubmit(event){
        event.preventDefault();
        alert(input +" "+ email+" "+age)
       
    }
    function emaily(e){
        setEmail(e.target.value)

    }


    return (
        <div style={{backgroundColor:value ?"#149eca":"red",height:"100vh"}}>
        {value}
    <span style={{cursor:"progress"}} onClick={inc}>{value ?"🌙" : "☀️"}</span>
    <form onSubmit={handlesubmit}>
       Name: <input onChange={theme}></input><br/>
       Email: <input onChange={emaily}/><br/>
       Age: <input onChange={(e)=> setAge(e.target.value)}/><br/>
        <button type="Submit">Submit</button>
    </form>
    
        </div>
    )
 }
 export default Project