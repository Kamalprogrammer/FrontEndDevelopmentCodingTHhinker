import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])

  const [editId, setEditId] = useState(null)


  //1.
  const handleChange = (e) => setTodo(e.target.value);

  //2.
  const handleAdd = () => {
    if (!todo.trim()) return;
    if (editId) {
      setTodos(
        todos.map(item =>
          item.id === editId ? { ...item, todo } : item
        )
      );
      setEditId(null);
    }
    else {
      setTodos([...todos, { id: uuidv4(), todo, isComplete: false }]);
    }
    setTodo("");
  }



  const handleEdit = (id) => {
    const itemToEdit = todos.find(item => item.id === id);
    setTodo(itemToEdit.todo);
    setEditId(id);
  }

  const handleDelete = (id) => {
    setTodos(todos.filter(item => item.id !== id));
  }


  const handleCheckbox = (id) => {
    setTodos(
      todos.map(item =>
        item.id === id
          ? { ...item, isComplete: !item.isComplete } // toggle complete state
          : item
      )
    );
  }


  return (
    <>


      <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh]">

        <div className="addTodo my-5">
          <h2 className="text-lg font-bold">{editId ? "Edit Todo" : "Add Todo"}</h2>
          <input
            onChange={handleChange}
            value={todo}
            type="text"
            className="w-1/2 bg-black text-white"
          />



          <button
            onClick={handleAdd}
            className="bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-6">
            {editId ? "Update" : "Add"}
          </button>



        </div>
        <h2 className="text-lg font-bold">My Todos</h2>


        <div className="todos">
          {todos.map(item => (
            <div
              key={item.id}
              className="todo flex my-3 w-1/4 justify-between"
            >
              <input
                onChange={() => handleCheckbox(item.id)}
                type="checkbox"
                checked={item.isComplete}
              />

              {/* Todo text (strikethrough if completed) */}
              <div className={item.isComplete ? "line-through" : ""}>
                {item.todo}
              </div>


              <div className="buttons">
                <button
                  onClick={() => handleEdit(item.id)}
                  className="bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1">
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
