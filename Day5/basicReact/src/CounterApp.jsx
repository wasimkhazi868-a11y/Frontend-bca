import React, { useState } from "react";

function CounterApp(){
    //usestate hook
    let [count,setCount]= useState(0);

    // let count = 0;
    // logic to increase the counter value;
    function handleIncrement(){
        setCount(count+1);
        console.log(count);
    }
    function handleDecrement(){
        setCount(count-1);
        console.log(count);
    }

    return(
        <div>
            <h1>CounterApp</h1>
            <h3>Counter:{count}</h3>
            <button onClick={handleIncrement}>increment</button>
                  <button onClick={handleDecrement}>Decrement</button>
        </div>
    )
    
}


export default CounterApp;