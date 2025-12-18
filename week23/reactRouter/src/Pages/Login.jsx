import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
// import { Image } from ".../public/login.jpg";

export default function Login(){
    const {auth, login, logout } = useContext(AuthContext);
    return(
        <>
        <div className="mt-10 w-full h-[70vh] bg-blue-300 text-center rounded-2xl">
            <h1 className="text-3xl font-bold pt-[20px] ">Login Page</h1>
            <h2>Auth:{auth?"Yes":"No"}</h2>
            <button className="hover:bg-amber-400 hover:p-3.5" onClick={login} disabled={auth}>
                Login
            </button>
            <hr />
            <button className="bg-amber-200" onClick={logout} disabled={!auth}>
                Logout
            </button>
            
        </div>
        </>
    )
}