import { React , useState} from "react";
import './Project.css';


const Project=()=>{
       const [dark, setDark] = useState(false);

    const[form,setForm]=useState({
        name:"",
        age:"",
        department :"",
        marks : ""
    })

    const[value,setValue]=useState({
        name:"Tharunes",
        age:18,
        department :"CSE",
        marks : 90
    })

    function change(e){
        setValue({
            ...value,
            [e.target.name]:e.target.value
    
    })
    }
     function inc(){
    setValue(value+1)
  }
  function dec(){
    setValue(value-1)
  }

  


    function Submit(e){
        e.preventDefault();
        setForm({
            ...form,
            name:value.name,
            age:value.age,
            department:value.department
        })
    }


    return(
      

        <>
      

        {form.name}<br/>
        {form.department}<br/>
        {form.age}
        <form onSubmit={Submit}>
           < div className={dark ? "app dark" : "app"}></div>
            <button onClick={() => setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
               <h1>Add Student</h1>
            Name<input onChange={change} name={"name"}></input><br/>
            Dept<input onChange={change} name={"dept"}></input><br/>
            Age<input onChange={change} name={"age"}></input><br/>
            <button type="submit">Submit</button>
            
        </form>
        
        </>
    )
}

export default Project;
