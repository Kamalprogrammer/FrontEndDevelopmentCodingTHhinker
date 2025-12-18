import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Cart from "../pages/Cart";
import CheckOut from "../pages/CheckOut";
import Login from "../pages/Login";
import ProductDetails from "../pages/ProductDetails";
import Products from "../pages/Products";
import NotFound from "../pages/NotFound";


export default function AllRoutes(){
        return <div>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/products" element={<Products/>}/>
                <Route path="/cart" element={<Cart/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/checkout" element={<CheckOut/>}/>
                         
                <Route path="/products/:prodct" element={<ProductDetails/>}/>

                <Route path="/*" element={<NotFound/>}/>
            </Routes>
        </div>
              
};