import { useState, useEffect } from "react";

export default function Timer() {
    const [time, setTime] = useState(10)

    useEffect(() => {
    const handleID = setInterval(() => {
            console.log("hello from timer", time)
            // console.log(time)
            console.log("handleID", handleID);


            setTime((value)=>{
                if(value==0){
                    clearInterval(handleID)
                    return 0;
                }
                return value-1;
            });
        }, 1000);


const cleanUp = ()=>{
    clearInterval(handleID)
    console.log("timer stop  and claenup fucntion is runnin" )
}
return cleanUp;
    },[])
    return (
        <>
        {<h1>Timer: {time}</h1>}
        </>
    )
}