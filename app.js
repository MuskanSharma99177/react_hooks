import React, { useState } from "react"
import ReactDOM from "react-dom/client"

function Counter(){
    // let count=0;// bad practice
    let [count,setCount]=useState(0);
    function incrementcounter(){
        count=count+1;
        setCount(count);
        // console.log(count);
        // document.querySelector('h1').innerHTML=`Counter : ${count}`;// bad practice
    }
    function decrementcounter(){
        count=count-1;
        setCount(count);
        // console.log(count);
        // document.querySelector('h1').innerHTML=`Counter : ${count}`;// bad practice
    }
    return(
        <>
            <div className="counter">
                <h1>Counter: {count}</h1>
                <button className="btn" onClick={incrementcounter}>Increment : {count}</button>
                <button className="btn" onClick={decrementcounter}>Decrement : {count}</button>
            </div>
        </>
    )
}
ReactDOM.createRoot(document.getElementById('root')).render(
    <>
        <Counter/>
    </>
)