import React from "react";

function Basic(){
    let num = 1234567890;
    let name = "wasim";
    let arr = [2,4,6,8,10];
    let furits = ["apple","mango","banana","orange"];
    return(
        <div>
            <h1>my number: {num}</h1>
            <h1>my name is :{name}</h1>
            <h3>my array is :{arr}</h3>
            <ul>
                {
                    furits.map(function(furits,index){
                       return <li key={index}>{furits}</li>
                                                    
                    })
                }
            </ul>
        </div>
    )
}

export default Basic