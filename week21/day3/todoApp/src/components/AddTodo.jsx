import { useState } from "react";

export default function AddTodo({ handleTodo }) {
    const [text, setText] = useState("");
// 1.
    const handleText = (e) => {
        setText(e.target.value); 
        // value is capturing using input 
        };
// 2.
    const handleClk = () => {
        handleTodo(text);  
        //using props it will take values at app.jsx component 
        setText("")
        // because we want to reset input value emplty after each Entry
    };
    return (
        <>
            <input type="text"
                name=""
                id=""
                value={text}
                // To privide controled structure through react, now data will come from state 
                placeholder="Enter Title.."
                onChange={handleText} />

            <button onClick={handleClk}>Add Todo</button>
        </>
    )
}