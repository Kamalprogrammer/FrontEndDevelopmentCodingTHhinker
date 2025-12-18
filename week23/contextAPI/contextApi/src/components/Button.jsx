import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";


export default function Button({btnText, onClick}){
    const {theme} = useContext(ThemeContext);
    return(
        <button
         style={{
            backgroundColor:theme=="light"? "white":"black", 
            color:theme == "light"?"black":"white", 
            border: `1px solid ${theme=="light"?"black":"white"}`,
            padding: "15px 25px"
         }}
         onClick={onClick}>
            {btnText}
        </button>
    );
}