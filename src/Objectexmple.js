import React from "react";

const Objectexample =()=>{
    const student =[{
        id:1,
        name:"Arun",
        age:21,
        dept:"CSE",        
        mark:90

    },
    {
        id:2,
        name:"Ravi",
        age:20,
        dept:"AIML",
        mark:90

    }
]
//const data = student.map((i) =>{
 //   return(
   //     <>
     //   {i.name}
       // </>
  //  )
//})
const numbers = [1,2,3,4,5,6];
console.log(numbers.pop());
const filterd = numbers.filter(
    function(x) {
        return x > 5;
    }
);
console.log(filterd);
 
const datamark = student.filter((i) => i.mark >= 90);
console.log(datamark);
return(
    <>
    <table>
        <thead>
            <tr>
                <th> Name</th>
                <th> Age</th>
                <th> Mark</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Tharunes</td>
                <td>18</td>
                <td>90</td>
            </tr>
            <tr>
                <td>Thendral</td>
                <td>19</td>
                <td>90</td>
            </tr>
        </tbody>
    </table>
    {
        datamark.map((i)=>{
            return(
                <React.Fragment key={i.id}>
                {i.name}
                </React.Fragment>
            )
        })
    }
    </>
)


}
export default Objectexample;