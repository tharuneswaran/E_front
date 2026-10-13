import React from "react";
import { Link,Outlet ,useNavigate} from "react-router-dom";
function Payment() {
    const navigate= useNavigate()
    return(
        <>
       
        <h1>This is Payment Page</h1>
        <button onClick={()=>navigate("about")}>About</button>
        <Outlet/>
       
        </>
    )
}
export default Payment

