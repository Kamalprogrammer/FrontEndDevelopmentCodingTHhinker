import { useEffect, useState } from "react";

export default function Title(){
    const[count, setCount] = useState(0);
    console.log(1);




    // ismei likha gya content last mei load hota hei.. because it handles events those are ascncronous 
   useEffect(()=>{
    document.title = `count: ${count}`
    console.log(3)
   },[])
//[] ye dependecy array hei jo rendering ko ek baar karke ruk deta hei


   console.log(2)


    return(
        <>
        <h1>Hello From Document API....</h1>
        <h3>Count: ${count}</h3>
        <button onClick={()=>setCount(count+1)}> Add Count </button>
        </>
    )
}