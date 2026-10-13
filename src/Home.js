import React from "react";
import { Link,Outlet ,useNavigate, useParams} from "react-router-dom";

function Home(){
    const{id}=useParams()
    return(
<>

<h1>This is Home Page</h1>
cons{id} = useParams()
<Outlet/>
</>
    )
}
export default Home