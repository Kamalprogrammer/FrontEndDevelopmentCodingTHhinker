import Navbar from "./components/Navbar.jsx"
import Create from "./components/Create.jsx"
import Read from "./components/Read.jsx"
import Update from "./components/Update.jsx"
import { BrowserRouter, Route,Routes } from "react-router"


function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/create" element={<Create/>} />
        <Route path="/read" element={<Read/>}/>
        <Route path="/edit/:id" element={<Update/>}/>
      </Routes>
        
      </BrowserRouter>
   

    </>
  )
}

export default App
