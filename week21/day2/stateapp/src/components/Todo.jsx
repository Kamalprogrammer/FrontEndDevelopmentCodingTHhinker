import { useState } from "react";

export default function Todo() {
    const [text, setText] = useState(""); //to capture values 
    const [todoArr, setTodoArr] = useState([])  //here we will store array of object and first there wiil be blank array 

    const handleText = (e) => {
        setText(e.target.value); // value is capturing using input 
        // console.log(e)

    };


    // this function will handle to set the values from input 
    const handleTodo = () => {
        let todo = {
            id: Date.now(),
            title: text,
            status: text.length > 5 ? true : false

        };

        // TodoArr.push(todo): nahi karna kyoki render nahi hoga 

        const newTodo = [...todoArr, todo]; //here it will expand and make new array based on the expansion of todoArray & todo
        setTodoArr(newTodo);


    }
    // console.log(newTodo);

    return (
        <>
            {/* {<p>{text}</p>} */}
            <input type="text"
                name=""
                id=""
                placeholder="Enter Title.."
                onChange={handleText}/>

            <button onClick={handleTodo}>Add Todo</button>

            {todoArr.map((todo) => (
                <div
                    key={todo.id}
                    style={{
                        border: "1px solid black",
                        padding: "20px",
                        margin: "20px",
                        textAlign: "center",
                    }}>

                    <h1>ID: {todo.id}</h1>
                    <h2>Title: {todo.title}</h2>
                    <h3>Status: {todo.status ? "complited" : "not completed"}</h3>
                </div>
            ))}
        </>
    )
}