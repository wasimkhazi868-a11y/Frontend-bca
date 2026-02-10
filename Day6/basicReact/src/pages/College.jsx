import React from "react";
import { Link, Outlet } from "react-router";

function College(){
    return(
        <div>
            <h1>hii i am college page</h1>
<nav>
    
            <Link to="details">Details</Link>
            <Link to="info">Info</Link>
            <Link to="department">Department</Link>
</nav>

            <Outlet/>
        </div>
    )
}

export default College;