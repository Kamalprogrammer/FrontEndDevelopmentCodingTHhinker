import { useState, useEffect, useRef } from "react"

export default function TimerWithref() {
    const [time, setTime] = useState(4050);
    const handleTimer = useRef(null);//{current: null}

    const handleStart = () => {
        console.log("handleStart function called");

        if (handleTimer.current != null) {
            return;
            // to make yadi null nahi hei tabhi start krna 
        }

        handleTimer.current = setInterval(() => {
            console.log("handleId", handleTimer.current);
            setTime((value) => {
                if (value == 0) {
                    clearInterval(handleTimer.current);
                    return 0;
                }
                return value - 1;

            });

        }, 1000);

    };


// printing value in 00:00:00 Form 
const getvalSoon = (val) =>{
    return val<10?`0${val}`: val;
}

const displayTime = (timeInSec) =>{
    const sec = timeInSec % 60; //to get in seconde 
    const mn = Math.floor((timeInSec%3600)/60) //to get into minutes 
    const hr = Math.floor(timeInSec/3600);
    // return `${getvalSoon(hr):${getvalSoon(mn)}:${getvalSoon(sec)}}`

    return `${getvalSoon(hr)}: ${getvalSoon(mn)}: ${getvalSoon(sec)}`
}

 


    const handleStop = () => {
        console.log("handle Function Called");
        console.log("handleID", handleTimer.current);
        clearInterval(handleTimer.current);
        handleTimer.current = null;// fir se satart krene ke liye value ko null karna 

    }
    const handleReset = () => {
        handleStop();
        setTime(0);//value ko fir se  0 kar denge 
        //isko update krke 0 kiya taki restart krne par 0 ho jaye 

    }

    useEffect(() => {
        // const cleanUp = ()=>{
        //     console.log("time stop and cleanup function ")
        // }
        return handleStop();
    }, []);



    return (
        <>
            <h1>{displayTime(time)}</h1>
            <button onClick={handleStart}>Start</button>
            <button onClick={handleStop}>Stop</button>
            <button onClick={handleReset}>Reset</button>
        </>
    )

}