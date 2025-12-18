import { createContext, useState  } from "react";
// 1st Creat A content object 
export const ThemeContext = createContext();


// 2nd Create a Context Component & Return with the .Provider and Values 
export default function ThemeContextProvider(){
    const[theme, setTheme] = useState("light");


    const toggleTheme = ()=>{
        setTheme(theme == "light" ? "dark": "light");
    };


    return(
        <ThemeContext.Provider value={{theme, toggleTheme}}>
        {props.children}
        </ThemeContext.Provider>
    )
}
