import { useState } from "react";
import "../styles/Dashboard.css"

function Dashboard() {
  const[title,setTitle]=useState("")
  const[description,setDescription]=useState("")
  const[category,setCategory]=useState("")
  const[priority,setPriority]=useState("")
  const[dueDate,setDueDate]=usestate("")
  const[status,setstatus]=usestate("")

  const handleAddTask=()=>{
    console.log(title,description,category,priority,dueDate,status)
  }
  return (
    <div className="dashboard-container">
      <h1>Dashboard Page</h1>
    </div>
  );
}

export default Dashboard;