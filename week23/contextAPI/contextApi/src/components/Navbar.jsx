import { useContext } from "react";
import { Theme } from "./Theme";

export default function Navbar() {

    const data = useContext(Theme);
    console.log(data);

    return (
        <>
            <h1 style={{ color: data.theme }}>I am Navbar...</h1>
            {/* {console.log(data.theme)} */}
        </>
    )



}