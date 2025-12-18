import products from "./products.json"
// import { useState } from 'react'
import './App.css'
import Cart from "./components/Cart"
import Product from "./components/Product"

export default function App(){
  return(
    <div className='App '>
      <Cart/>
      <div className="products flex flex-wrap justify-around gap-5">
        {products.map((el)=>(
          <Product {...el}/>
        ))}
      </div>
    </div>
  )
}
