import { useState } from "react";
import AddTodo from "./AddTodo";
import TodoItem from "./TodoItem";

export default function Todo(){
    const [todoAdd, setTodoArr] = useState[[]]
    return(
        <>
        <AddTodo handleTodo={{handleTodo}}/>
        {
            setTodoArr.map((todo)=>{
                <TodoItem todo={todo} 
                key={todo.id} 
                handleToggle={handleToggle} 
                handleDelete={handleDelete}/>
            })
        }
        
        </>
    )
}