import React from "react";
import { Link,Outlet } from "react-router-dom";
function Contact() {
    return(
        <>
        
        <h1>This is Contact Page</h1>
    
        <Link to="payment">Payment</Link>
        <Outlet/>
        </>
    )
}
export default Contact

