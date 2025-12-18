import { useReducer, useRef } from "react";
export function Ref(){
    const ref = useRef(null);
    console.log(ref)

    const handleChange = ()=>{
        ref.current= "hellow";
    }
return(
    <>
    <h1>Hello from Ref</h1>
    <button onClick={handleChange}>Change </button>
     </>
)


}