import { useState } from "react"

export default function Second(){

    const [amount, setAmount] = useState(0);


    const handleDeposite=()=>{
        setAmount(amount+100);
        setAmount(amount+100);
        setAmount(amount+100);
        setAmount(amount+100);
        setAmount(amount+100);
        setAmount(amount+100);
        console.log(`amout is: ${amount}`)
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