import { useState } from "react"

export default function Third(){

    const [amount, setAmount] = useState(0);


    const handleDeposite=()=>{
        // setAmount(amount+100);
        // console.log(`amout is: ${amount}`)


        setAmount((prev)=>prev+100); //0-->100
        setAmount((prev)=>prev+100); // 100-->200
        setAmount((prev)=>prev+100);//200--300
    }
        
    const handleWithdraw = ()=>{
        setAmount(amount-100);
    }
    return (
        <div>
            <h1>Current: {amount}</h1>
            <button onClick={handleDeposite }>Deposite 100</button>
            <button onClick={handleWithdraw}>Withdraw 100</button>

        </div>
    )
}