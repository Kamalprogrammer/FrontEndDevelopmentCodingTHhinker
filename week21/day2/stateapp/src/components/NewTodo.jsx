import { useState } from "react";

export default function NewTodo() {
    // using useState to manage the state of the data 

    const [text, setText] = useState(" ")
    const [todoArr, setTodoArr] = useState([])

    const handleText = (val) => {
        setText(val.target.value)
    }

    const handleTodo = () => {
        let todoObj = {
            id: Date.now(),
            task: text,
            status: text.length>5 ? true : false
        }

        const newArr = [...todoArr, todoObj]
        setTodoArr(newArr)
    }


    return (

        // | this is called fregment 
        <>
            <input type="text" placeholder="Task" onChange={handleText} />
            <button onClick={handleTodo} >Add Todo </button>


            {todoArr.map((todoObj) => (
                <div key={todoArr.id} 
                style={{ border: "1px solid red", padding: "20px" }}>
                    
                    <h1>{todoObj.id}</h1>
                    <h2>{todoObj.task}</h2>
                    <h2>{todoObj.status ? "completed" : "not completed "}</h2>

                </div>
            ))}

        </>
    )

}

