export default function TodoItem({todo, handleToggle, handleDelete,updateTodo }) {
    return (
        <>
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
                <button onClick={() => handleToggle(todo.id)}>Toggle</button>
                <button onClick={() => handleDelete(todo.id)}>Delete</button>
                <button onClick={()=>updateTodo(todo.id,todo.text)}>Edit</button>
            </div>
        </>
    )
}