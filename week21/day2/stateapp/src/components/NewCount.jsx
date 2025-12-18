import { useState} from "react";

export default function NewCount(){
    // making state to manage counter 

    const[count,setCount]= useState(0);

    const addNewCount=()=>{
        setCount(count+1);
    }

    const removeCount=()=>{
        setCount(count-2);
    }

    return(
        <>
        <h1>New Counter value is {count}</h1>
        <button onClick={addNewCount}>Click Me to Add </button>
        <button onClick={removeCount} disabled={count<1} >Click Me to Add </button>
        </>
    )
}