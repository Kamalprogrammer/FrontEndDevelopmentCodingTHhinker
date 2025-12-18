// import { use } from "react";
import { useState } from "react";
export default function ThreeTodo() {

    const [text, setText] = useState("");
    const [todoArr, setTodoArr] = useState([]);

    const handleChange = (e) => {
        setText(e.target.value);
        // console.log(text)
    }
    const handleClick = () => {
        console.log("HandleClick Just Clicked")

        let todo = {
            id: Date.now(),
            title: text,
            status: text.length > 5 ? true : false
        };
        const newTodo = [...todoArr, todo];
        setTodoArr(newTodo);
        console.log(newTodo);
    }
    return (
        <>

            <input type="text"
                placeholder="Ener Task"
                name=""
                onChange={handleChange}

            />

            <button onClick={handleClick}> Add Task</button>

            {todoArr.map((todo) => (
                <div style={{
                    border: "2px solid white",
                    padding: "5px",
                    width: "90vw",
                    height: "70vh",
                    alignSelf: "center"
                }}>
                    <h1>ID: {todo.id}</h1>
                    <h1>Task: {todo.title}</h1>
                    <h1>Status: {todo.status ? "Complete" : "Incomeplete"}</h1>

                </div>
            ))}

        </>
    )
}