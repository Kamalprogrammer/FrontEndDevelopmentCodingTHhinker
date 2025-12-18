import { useContext } from "react";
import { Theme } from "./Theme";

// useing context API 

export default function NavBar(){
    const data = useContext(Theme);
    console.log(data);

    return <h1 style={{color:data.theme}}>Hello There what is going on </h1>
}