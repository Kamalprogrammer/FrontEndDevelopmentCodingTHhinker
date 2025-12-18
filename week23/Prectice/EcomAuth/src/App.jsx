import NavBar from './assets/components/NavBar'
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import AllRoutes from './assets/components/AllRoutes'

function App() {
  

  return (
    <>
      <BrowserRouter>
      <NavBar/>
      <AllRoutes/>
      </BrowserRouter>
    </>
  )
}

export default App
