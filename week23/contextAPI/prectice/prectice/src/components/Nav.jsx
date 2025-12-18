import { AuthContext } from "../contexts/AuthContext"
import { useContext } from "react"
import Button from "./Button";

export default function Nav(){
    const {auth, login, logOut} = useContext(AuthContext);
    return(
        <>
        <div>
         <h1>Logo</h1>
            <h3>Auth: {auth?"Yes":"No"}</h3>
           <button btnText={login} onClick={login}/>
           <button btnText={logOut} onClick={logOut}/>
        </div>
        </>
    )
}