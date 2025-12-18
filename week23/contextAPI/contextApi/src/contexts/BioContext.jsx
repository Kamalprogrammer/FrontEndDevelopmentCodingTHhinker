import { createContext } from "react";

export const BioContext = createContext();


// 2nd Steps : Create BioProvider Component 

export default function BioContextProvider({ children }) 
{

    const MyName = "kamal";
    console.log(children)


    return (
        <BioContext.Provider value={MyName}>
            {children}


        </BioContext.Provider>
    )
}