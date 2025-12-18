import react from "react";
import { useSelector } from "react-redux";
export default function Cart(){
    const items = useSelector(state =>state)
    const total = items.cart.reduce((a,b)=>a+b.price,0);
    // console.log(total)
    // console.log("items:",items)
    return(
        <div className="alert alert-sucess my-2">
                <h3 className="text-center"> Total Items:{items.cart.length} ({total})/-</h3>
        </div>
    )
}