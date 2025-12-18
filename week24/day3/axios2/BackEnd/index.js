const express = require('express')
const app = express();

const port = process.env.PORT || 3000;



app.get('/api/products',(req,res)=>{
 const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 2499,
    image: "https://images.unsplash.com/photo-1585386959984-a41552231693"
  },
  {
    id: 2,
    name: "Smart Fitness Band",
    price: 1899,
    image: "https://images.unsplash.com/photo-1603791452906-b1c9cbe3f14d"
  },
  {
    id: 3,
    name: "Gaming Mouse RGB",
    price: 1299,
    image: "https://images.unsplash.com/photo-1587202372775-98927a7e14de"
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 3499,
    image: "https://images.unsplash.com/photo-1587206669181-6d0a98efc24a"
  },
  {
    id: 5,
    name: "4K Action Camera",
    price: 5999,
    image: "https://images.unsplash.com/photo-1508898578281-774ac4893a54"
  },
  {
    id: 6,
    name: "Wireless Charging Pad",
    price: 999,
    image: "https://images.unsplash.com/photo-1606813909355-2c8d42d1a4e8"
  },
  {
    id: 7,
    name: "Smart LED Bulb",
    price: 749,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  {
    id: 8,
    name: "Portable Bluetooth Speaker",
    price: 1599,
    image: "https://images.unsplash.com/photo-1512446816042-444d641267d4"
  },
  {
    id: 9,
    name: "Laptop Cooling Pad",
    price: 1199,
    image: "https://images.unsplash.com/photo-1587202372818-3e026b7d4f54"
  },
  {
    id: 10,
    name: "Noise Cancelling Earbuds",
    price: 2999,
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c6e9e9a"
  }
]


// simulation of time delay 
// http://localhost:3000/api/products?search=metal


if(req.query.search){
  const filterProducts = products.filter(product=>product.name.includes(req.query.search))
  res.send(filterProducts);
  return;
}


// want some delay in this api sulation 
setTimeout(()=>{
    res.send(products);
},3000)



})



app.listen(port, ()=>{
    console.log('server runnign on port ${port}');

})