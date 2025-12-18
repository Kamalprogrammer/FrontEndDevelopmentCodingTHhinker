// import { useEffect, useState } from "react";

// export default function Todo() {
//     const [todo, setTodo] = useState([]);//this is for data handiling 
//     const [load, setload] = useState(false);
//     const [err, setErr] = useState(false);

//     const getData = () => {
//         return fetch("https://jsonplaceholder.typicode.com/todos").then((res) =>
//             res.json());
//     };



//     //using useEffect
// // it will call all the function automatically
//     useEffect(()=>{
//         // console.log(1);
//         fetchAndGetData();
//     },[])


//     const fetchAndGetData = async () => {
//         try {
//             setload(true); 
//             const data = await getData()
//             setTodo(data);// srtting data into todo
//             setload(false) //after loading it will be false again 
//         } catch (err) {
//             setload(false);
//             setErr(true)
//             console.log(err)

//         }
//     };

//     if(load){
//         return <div className="w-full h-[100vh] m-auto ">

//         <button
//         className="bg-black text-white"
//         >Loading Data...</button>
//         </div>
//     }

//     if(err){
//         return <div className="w-full h-[100vh] m-auto ">

//         <button
//         className="bg-black text-white"
//         >Something Went Wrong ...</button>

//         </div>
//     }


//     return (
//         <>
//             <h1>Welcome To Todo App Using React API </h1>
//             {/* <button onClick={fetchAndGetData}>Click And Get Data </button> */}
//             <hr />

//             {todo.map((el) => (
//                 <div key={el.id}
//                     style={{ border: "1px solid red", margin: "20px", padding: "20px" }}>
//                     <h3>Id:{el.id}</h3>
//                     <h4>Title:{el.title}</h4>
//                     <h4>Status:{el.completed ? "yes" : "No"}</h4>
//                     <h4>UserID: {el.userId}</h4>
//                 </div>
//             ))}
//         </>
//     )
// }


