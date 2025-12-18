import { useState } from "react";
import AddTodo from "./AddTodo";
import TodoItem from "./TodoItem";
import UpdateTodo from "./UpdateTodo";

export default function Todo() {

    const [todoArr, setTodoArr] = useState([])
    //here we will store array of object and first there wiil be blank array 
    // this function will handle to set the values from input 
// 3.
    const handleTodo = (text) => {
        let todo = {
            id: Date.now(),
            title: text,
            status: text.length > 5 ? true : false
        };


 // 4.
        // TodoArr.push(todo): nahi karna kyoki render nahi hoga 
        const newTodo = [...todoArr, todo];
        //here it will expand and make new array based on the expansion of todoArray & todo
        setTodoArr(newTodo);
        // setText("")
    }
// 5.
    const handleToggle = (id) => {
        var newTodo = todoArr.map((todo) =>
            todo.id == id ? { ...todo, status: !todo.status } : todo
            //it will change samajh le saral hei 
        );
        setTodoArr(newTodo);
    }
// 6. 
    const handleDelete = (id) => {
        var newTodo = todoArr.filter((todo) =>
            todo.id != id
            // it will return only those who will not match 
        )
        setTodoArr(newTodo);
    }
    // console.log(newTodo);
    // 7. 
    // {console.log(todoArr)}
    const handleUpdate = (id, text) => {
        setTodoArr((todoArr) =>
            todoArr.map((el) =>
                el.id === id ? { ...el, text: newText } : el))
    }

    return (

        <div>
            {/* {<p>{text}</p>} */}

            <AddTodo handleTodo={handleTodo} />
            {todoArr.map((todo) => (
                <TodoItem
                    todo={todo}
                    key={todo.id}
                    handleToggle={handleToggle}
                    handleDelete={handleDelete}
                    handleUpdate={handleUpdate}
                     />
                     
            ))}
            
        </div>

    )
}