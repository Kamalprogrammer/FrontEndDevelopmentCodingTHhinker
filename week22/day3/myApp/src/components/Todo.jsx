import { useState, useEffect } from "react"

export default function Todo() {
    const [todo, setTodo] = useState([]);
    const [load, setLoad] = useState(false);
    const [err, setErr] = useState(false);
    const [page, setPage] = useState(1);

    // Data is commming from api 
    const getData = (api) => {
        return fetch(api).then((res) => res.json());
    };

    //it will return a fullfiled promise 

    // page ko update krne ke liye new page ko setPage state se manage karnge 
    const handlePage = (val) => {
        const newPage = val + page;
        setPage(newPage)
    }


    // only 1 time called during 1st rendrign 

    useEffect(() => {
        console.log(1);
        fetchandGetTodo(page);
        //page = current page for the data dispaly 
    }, [page])

    // jab jab page ki value update hogi to function call hoga 

    // yahaan page ko again render krne ke liye ham page ko array dependecy mei paas krke 



    const fetchandGetTodo = async (page) => {
        try {
            setLoad(true);
            const data = await getData(`https://jsonplaceholder.typicode.com/todos?_limit=10&_page=${page}`)
            setTodo(data)
            setLoad(false)
        } catch (error) {
            setLoad(false);
            setErr(true);
            console.log(error);
        }
    };

    if (load) {
        return <h1>Loading....</h1>

    }
    if (err) {
        return <h1>Something Went wrrong </h1>
    }


    return (
        <>
            <h1>Welcome To Todo App Using React API </h1>
            {/* <button onClick={fetchAndGetData}>Click And Get Data </button> */}
            <hr />

            {todo.map((el) => (
                <div id={el.id}
                    style={{ border: "1px solid red", margin: "20px", padding: "20px" }}>
                    <h3>Id:{el.id}</h3>
                    <h4>Title:{el.title}</h4>
                    <h4>Status:{el.completed ? "yes" : "No"}</h4>
                    <h4>UserID: {el.userId}</h4>
                </div>
            ))}

            <button onClick={() => handlePage(-1)} disabled={page == 1}>Previous</button>
            <button>{page}</button>
            <button onClick={() => handlePage(1)}>Next</button>

        </>
    )
}