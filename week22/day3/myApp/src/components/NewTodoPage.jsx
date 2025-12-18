// import { useState, useEffect, useSyncExternalStore } from "react"

// export default function NewPageTodo() {
//     const [todo, setTodo] = useState([]);
//     const [load, setLoad] = useState(false);
//     const [err, setErr] = useState(false);
//     const [page, setPage] = useState(1);


//     // get the data from api 

//     const getData = (api) => {
//         return fetch(api).then((res) => res.json());
//     }

// //manage page 

//     const handlePage = (val)=>{
//         const newPage = val+page;
//         setPage(newPage);
//         }

//     //to call the api 
//     useEffect(() => {
//         GetAndFetchData(page)
//     }, [page])
//     // page ke update hone par firse chalega 


//     // 

//     // here will data come 

//     const GetAndFetchData = async (page) => {
//         try {
//             setLoad(true);
//             const data = await  getData('https://jsonplaceholder.typicode.com/todos?_limit=10&_page=${page}')
//             setTodo(data)
//             setLoad(false)
//         }catch(err){
//             setLoad(false)
//             setErr(true)
//             console.log(error)
//         }
//     };


//     if(load){
//         return <h1>Data Is Loading....</h1>
//     }

//     if(err){
//         return <h1>Something went wrong....</h1>
//     }




// // "userId": 1,
// //     "id": 1,
// //     "title": "delectus aut autem",
// //     "completed": false


//     return (
//         <div>
//            {todo.map((el)=>(
//             <div
//             key={el.id}
//             >

//             <p>Title:{el.title}</p>
//             <p>Title:{el.completed ? "Yes":"No"}</p>



//             </div>
//            ))}


//            <button onClick={()=>handlePage(-1)}>Previous</button>
//            <h1>Page:{page}</h1>
//            <button onClick={()=>handlePage(+1)}>Next</button>
//         </div>
//     )
// }


import { useState, useEffect } from "react";

export default function NewPageTodo() {
  const [todo, setTodo] = useState([]);
  const [load, setLoad] = useState(false);
  const [err, setErr] = useState(false);
  const [page, setPage] = useState(1);

  // get the data from api
  const getData = (api) => {
    return fetch(api).then((res) => res.json());
  };

  // manage page
  const handlePage = (val) => {
    const newPage = val + page;
    if (newPage > 0) {
      setPage(newPage);
    }
  };

  // to call the api
  useEffect(() => {
    GetAndFetchData(page);
  }, [page]);

  const GetAndFetchData = async (page) => {
    try {
      setLoad(true);
      const data = await getData(
        `https://jsonplaceholder.typicode.com/todos?_limit=10&_page=${page}`
      );
      setTodo(data);
      setLoad(false);
    } catch (error) {
      setLoad(false);
      setErr(true);
      console.log(error);
    }
  };

  if (load) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold text-gray-600">
        Data is Loading...
      </div>
    );
  }

  if (err) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold text-red-600">
        Something went wrong...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Todo List */}
      <div className="flex-1 p-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {todo.map((el) => (
          <div
            key={el.id}
            className="bg-white rounded-xl shadow p-4 hover:shadow-md transition"
          >
            <p className="font-medium text-gray-800">
              <span className="font-semibold">Title:</span> {el.title}
            </p>
            <p className="mt-2 text-sm">
              <span className="font-semibold">Completed:</span>{" "}
              {el.completed ? (
                <span className="text-green-600 font-medium">Yes</span>
              ) : (
                <span className="text-red-600 font-medium">No</span>
              )}
            </p>
          </div>
        ))}
      </div>

      {/* Sticky Pagination */}
      <div className="sticky bottom-0 bg-white border-t shadow-md p-4 flex items-center justify-between">
        <button
          onClick={() => handlePage(-1)}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
        >
          Previous
        </button>
        <h1 className="text-lg font-semibold text-gray-700">Page: {page}</h1>
        <button
          onClick={() => handlePage(1)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Next
        </button>
      </div>
    </div>
  );
}
