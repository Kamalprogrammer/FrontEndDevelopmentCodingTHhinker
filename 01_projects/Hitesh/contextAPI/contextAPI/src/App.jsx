import UserContextProvider from "./context/UserContextProvider"
import Login from "./components/Login"
import Profile from "./components/Profile"
function App() {
  
  return (
    <UserContextProvider>

      {/* here we are using the UserContextProvider */}
      <h1>Cofee&Code</h1>
      <Login/>
      <Profile/>
    </UserContextProvider>
  )
}

export default App
