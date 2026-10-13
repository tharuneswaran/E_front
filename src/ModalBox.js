import {React,useState} from 'react';
import './ModalBox.css'

function ModalBox() {

    const[modal,setModal]=useState(false)
    
  return (
    <>
    <div>ModalBox</div>
    <button className='confirm' onClick={()=>setModal(true)}>Confirm</button>
    {modal?<div className='modal'>
        <spam>Are you sure,Do you want to continue ?</spam>
        <button onClick={()=>setModal(false)}>OK</button>
    </div> : ""}


    <div>
        <button>X</button>
        <img src="C:\Users\Welcome\Downloads\WhatsApp Image 2026-10-07 at 3.03.19 PM.jpeg"/>
    </div>

    

  </>
  )
}

export default ModalBox