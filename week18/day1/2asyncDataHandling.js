// // 1. Using Promise 
// //creating a promise 
// const promise = new Promise((resolve, reject) => {
//     if (true) {
//         resolve("hello bhai")
//     } else {
//         reject("bura hall hei")
//     }
// });


// // cathching value 
// promise.then((res) => console.log("res", res))
//     .catch((rej) => console.log(rej))



 
// // 2. Using fetch function 
// let x = fetch("https://jsonplaceholder.typicode.com/todos")
//     .then((res) => res.json())//return redable stream 
//     .then((data) => console.log(data)) //return data
//     .catch((err) => console.log(err))


// 3. Using Async & Await Keyword 

async function getData() {
    const response = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd");
    const data = await response.json();
    console.log(data);
}


// async function getData(){
//     const response = await fetch("")
//     const data = await response.json();
//     console.log(data);
// }


// async function getData(){
//     const response = await fetch("")
//     const data = await response.json();
//     console.log(data)
// }

getData();