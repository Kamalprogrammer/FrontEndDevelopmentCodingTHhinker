import { createContext, useState } from "react";

export const AuthContext = createContext();
export default function AuthContextProvider({children}){
    const [auth, setAuth]= useState(false);

    const login = ()=>{
        setAuth(true);
    }
    const logOut = ()=>{
        setAuth(false);
    }

    return(
        <>
        <AuthContext.Provider value={{auth, login, logOut}}>
            {children}
        </AuthContext.Provider>
        </>
    )

}

