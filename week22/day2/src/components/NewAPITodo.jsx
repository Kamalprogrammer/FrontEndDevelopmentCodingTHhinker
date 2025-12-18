import { useState, useEffect } from "react";

export default function NewAPITodo() {
    const [todo, setTodo] = useState([]);
    const [load, setLoad] = useState(false);
    const [err,setErr] = useState(false);

    const getData = () => {
        return fetch("https://jsonplaceholder.typicode.com/todos")
        .then((res) => res.json())
    }



    useEffect(()=>{
        fetchAndGetData();
    },[])

    const fetchAndGetData = async () => {
        try {
            setLoad(true)
            const data = await getData();
            setTodo(data)
            console.log(data)
            setLoad(false);
        } catch (err) {
            setLoad(false)
            setErr(err)
            console.log("Something Went Wrong");
        }
    }

    if(load){
        return <div>
            <button>Data Loading </button>
        </div>
    }

    if(err){
        return <div>
            <button> Something Went Wrong </button>
        </div>
    }

    return (
        <div>
            <h1>WellCome to useEffect Using API </h1>

{/* id": 1,
    "title": "delectus aut autem",
    "completed": false */}




            {todo.map((el)=>(
                <div
                key={todo.id}
                >
                   <h1>ID: {el.id}</h1>
                   <h2>Task: {el.title}</h2>
                   <h2>Status: {el.completed?"Completed": "Incomplete"}</h2>
                </div>
            ))}
        </div>
    )
}