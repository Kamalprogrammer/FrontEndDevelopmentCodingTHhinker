import { useState, useEffect } from "react"
import { useParams } from "react-router-dom";

export default function ProductsDetails() {
  const [product, setProduct] = useState({});
  const prodct = useParams();
  console.log(val)

  // fetching data from API 

  const getProducts = () => {
    return fetch(`https://fakestoreapi.com/products/${prodct}`)
      .then((res) => res.json());
  };


  const fetchAndGetProducts = async () => {
    try {
      const data = await getProducts();
      setProduct(data)
      console.log(data)
      console.log(product)
    } catch (err) {
      console.log(err)

    }
  };


  // fetching data or API Loading on Mount Fase using useRef

  useEffect(() => {
    fetchAndGetProducts();
  }, [])



  return (<div className="flex flex-wrap">
    <div className="max-w-xl mx-auto border p-5 rounded shadow">
      <img src={product.image} alt={product.title} />
      <h1 >{product.title}</h1>
      <p >{product.category}</p>
      <p >{product.description}</p>
      <p >${product.price}</p>
      <span >
        ⭐ {product.rating.rate} ({product.rating.count})
      </span>
    </div>


  </div>
  )
}