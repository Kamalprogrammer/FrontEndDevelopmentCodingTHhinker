import { useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleInput = (e) => setTodo(e.target.value);

  const handleAddTodo = () => {
    if (!todo.trim()) return;

    if (editId) {
      setTodos((prev) =>
        prev.map((el) => (el.id === editId ? { ...el, text: todo } : el))
      );
      setEditId(null);
    } else {
      setTodos([...todos, { id: Date.now(), text: todo, isComplete: false }]);
    }

    setTodo("");
  };

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const handleCheckbox = (id) => {
    setTodos(
      todos.map((item) =>
        item.id === id ? { ...item, isComplete: !item.isComplete } : item
      )
    );
  };

  const handleEdit = (id) => {
    const itemEdit = todos.find((todoTitle) => todoTitle.id === id);
    setTodo(itemEdit.text);
    setEditId(id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl sm:text-4xl font-bold text-indigo-700 mb-8">
        React Todo App
      </h1>

      <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xl bg-white rounded-xl shadow-md p-4">
        <input
          type="text"
          value={todo}
          onChange={handleInput}
          placeholder="Add your todo here..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={handleAddTodo}
          className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-200"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <div className="mt-8 w-full max-w-2xl space-y-4">
        {todos.length === 0 && (
          <p className="text-center text-gray-500">No todos added yet.</p>
        )}

        {todos.map((el) => (
          <div
            key={el.id}
            className="flex flex-col sm:flex-row justify-between items-center bg-white border border-gray-200 rounded-xl shadow-sm px-4 py-3 hover:shadow-md transition duration-200"
          >
            <p
              className={`text-lg font-medium ${
                el.isComplete
                  ? "line-through text-green-600"
                  : "text-gray-800"
              }`}
            >
              {el.text}
            </p>

            <div className="flex flex-wrap gap-3 mt-2 sm:mt-0">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  onChange={() => handleCheckbox(el.id)}
                  checked={el.isComplete}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-600">Mark Done</span>
              </label>

              <button
                onClick={() => handleEdit(el.id)}
                className="px-4 py-1.5 bg-yellow-400 hover:bg-yellow-500 text-sm text-white font-semibold rounded-lg transition"
              >
                Edit
              </button>
              <button
                onClick={() => deleteTodo(el.id)}
                className="px-4 py-1.5 bg-red-500 hover:bg-red-600 text-sm text-white font-semibold rounded-lg transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
