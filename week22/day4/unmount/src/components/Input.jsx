import { useRef } from "react";
export default function Input(){
    const ref = useRef(null)


    const handleInput= ()=>{
        ref.current.focus();
    }
    return(
        <>
        <input ref={ref}
         type="text" 
         placeholder="Your Name" 
         id=""/>
        <button  onClick={handleInput}>Submit</button>
        </>
    )
}