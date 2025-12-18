import Button from "./Button";
import { AuthContext } from "../contexts/AuthContext";
import { useContext } from "react";
export default function Nav() {
    const { auth, login, logout } = useContext(AuthContext)

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
            }}>

            <h1>Logo</h1>
            <h3>Auth:{auth ? "Yes" : "No"}</h3>
            <Button btnText={"Login"} onClick={login} />
            <Button btnText={"Logout"} onClick={logout} />
        </div>
    )
}