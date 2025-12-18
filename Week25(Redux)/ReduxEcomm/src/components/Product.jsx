import react from "react"
import { addItem} from "../redux/slices/cartSlice"
import {useDispatch} from "react-redux";
export default function Product(props){
    // to dispatcth the function
    const dispatch = useDispatch();
    return(
        <div className="card w-52 md:h-60 border-2" >
            <img className="card-img-top w-full h-[50%] object-cover" src={props.image} alt={props.image} />
            <div className="card-body text-center pt-2 h-[20%]">
                <h5 className="card-title">{props.productName}</h5>
                <p className="card-text ">{props.price}</p>
                <button 
                onClick={(e)=>{dispatch(addItem({name:props.productName,price:props.price}))}}
                className="btn btn-primary bg-blue-700 py-2 px-5 rounded-xl text-white font-bold ">Add to cart</button>
            </div>
        </div>
    );
};