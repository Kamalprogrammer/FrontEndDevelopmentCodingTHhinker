// import Todo from './components/Todo'
// import './App.css'
// import NewAPITodo from './components/NewAPITodo'

// function App() {
 

//   return (
//     <>
//     {/* <Todo/> */}
//     <NewAPITodo/>
//     </>
//   )
// }

// export default App


// import Login from './components/Login'
// import React, { useState } from "react";

// function App() {
//   const [file, setFile] = useState(null);

//   const handleChange = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Uploaded File:", file);
//   };

//   return (
//     <>
//     <form onSubmit={handleSubmit}>
//       <input type="file" onChange={handleChange} />
//       <button type="submit">Upload</button>
//     </form>

//     <Login/>

//     </>
//   );
// }

// export default App;


import React, { useState, useMemo } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // useMemo: doubleCount recalculates only when count changes
  const doubleCount = useMemo(() => {
    console.log("Calculating...");
    return count * 2;
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <p>Double: {doubleCount}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>

      <input
        type="text"
        placeholder="Type something"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}


