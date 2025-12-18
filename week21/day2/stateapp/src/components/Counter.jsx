import { useState } from "react";

export default function Counter(){
    //always write state before return 
    const [count, setCount] = useState(0);// state managment 
    // actual value/state + html value updatation --> is done using updater function 
    // syntex [state(data, update fn that change satte/value )]= useState(initial value/ state)
    // console.log(count)

    const handleAdd=()=>{
        setCount(count+1);
    }

    const handleReduce=()=>{
        setCount(count-1);
    }
    return(
        <>
        <h1>Counter: {count}</h1>
        <button onClick={handleAdd}>Add</button>
        <button onClick={handleReduce} disabled={count<1}>Reduce</button>
        </>
    )
}