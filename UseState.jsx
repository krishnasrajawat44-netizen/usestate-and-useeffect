import React from "react";
import { useState } from "react";



const UseState = () => {
    const [counter, setCounter] = useState(0)

    const increase = () => {
        setCounter(prev => prev+1)
    }

    const decrease = () => {
        setCounter(prev => prev-1)
    }

    return (
        <>
            <h1>counter={counter}</h1>
            <button onClick={increase}>increase</button>
            <button onClick={decrease}>decrease</button>
        </>
    )
}



export default UseState;
