import { createContext, useContext } from "react";

export const ThemeContext = createContext({
    // we are taking varibale and methods to use int he components 
    themeMode: "light",
    darkTheme: ()=>{},
    lightTheme: ()=>{},
    // these are by default values 
})


// provider export karna yahaan se bhi kar esakte 

export const ThemeProvider = ThemeContext.Provider

// it will return useContext  to get access of the elements 
export default function useTheme(){
    return useContext(ThemeContext)
} 