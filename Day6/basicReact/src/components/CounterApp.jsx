import React, { useEffect, useState } from "react";

function CounterApp(){
    //state manage
    let [count,setCount]=useState(0);

    //use Effect
    useEffect(function(){
        console.log("i will run after every render");
        alert("hii i am useeffect");
    },[])

    function handleIncrease(){
        setCount(count+1);

    }
    function handleDecrease(){
        setCount(count-1);

    }
    return(
        <div>
            <h1>Counter App</h1>
            <h3>Counter:{count}</h3>
            <button onClick={handleIncrease}>Increase</button>
            <button onClick={handleDecrease}>Decrease</button>
        </div>
    )
}

export  default CounterApp;