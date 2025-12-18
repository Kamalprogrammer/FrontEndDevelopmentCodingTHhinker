import { useState } from "react";
export default function ThreeCounter(){

// creating a state that will store the input 
const[count, setCount] = useState(0)


const handleAdd = ()=>{
    setCount(count+1)
}

const handleDic = ()=>{
    setCount(count-1)
}

    return (
        <>
        <h1>{count}</h1>
        <button onClick={handleAdd}>Add</button>
        <button onClick={handleDic} disabled={count<1}>Mainus</button>
        
        </>
    )
}