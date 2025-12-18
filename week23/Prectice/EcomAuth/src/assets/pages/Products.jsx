import { useState, useEffect } from "react"
import { Link } from "react-router-dom";
export default function Products() {
  const [product, setProduct] = useState([]);

  // fetching data from API 

  const getProducts = () => {
    return fetch("https://fakestoreapi.com/products")
      .then((res) => res.json());
  };


  const fetchAndGetProducts = async () => {
    try {
      const data = await getProducts();
      setProduct(data)
      console.log(data)
      // console.log(product)
    } catch (err) {
      console.log(err)

    }
  };


  // fetching data or API Loading on Mount Fase using useRef

  useEffect(() => {
    fetchAndGetProducts();
  }, [])



  return (<div className="flex flex-wrap">
    {/* "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    "rating": {
      "rate": 3.9,
      "count": 120  */}



    {product.map((el) => (

      
      <div className=" flex flex-col gap-2 w-50 p-5 text-center "
        key={el.id}>
        <img className="w-20" src={el.image} alt={el.title} />
        <h1 className="text-lg font-bold p-0">{el.title}</h1>
        {/* <p>{el.description}</p> */}
        {/* <span className="bg-red-500 p-1 rounded pr-5 pl-5">{el.rating.rate}</span> */}
        {/* <span className="bg-red-500 p-1 rounded pr-5 pl-5">{el.rating.count}</span> */}
        {/* <h1>{el.price}</h1> */}
        <Link to={`/products/${el.id}`}>More Details</Link>
        {/* {console.log(el.id)} */}

      </div>
     
    ))}
  </div>
  )
}