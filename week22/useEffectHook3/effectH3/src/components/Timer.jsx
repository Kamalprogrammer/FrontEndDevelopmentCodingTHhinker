import { useState, useEffect } from "react";

function Timer() {
    const [time, setTime] = useState(10);
    useEffect(() => {
        console.log("hello from useEffect");

        const handleTimer = setInterval(() => {
            console.log("hello from timer", time);
            //10 value ko har baar update krne ke liye callback function yse karenge 
            setTime((value) => {
                if (value == 0) {
                    clearInterval(handleTimer);
                    return 0;
                }
                return value - 1;
                console.log("hello from timer ")
            });
        }, 1000);


        const cleanup = () => {
            console.log("clenup function called");
            clearInterval(handleTimer);
        };
        return cleanup;
    }, []);

    return <h1>Time: {time}</h1>;
}

export default Timer;