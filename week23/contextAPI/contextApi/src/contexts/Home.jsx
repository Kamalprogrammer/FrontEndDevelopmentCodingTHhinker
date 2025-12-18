import { useContext } from "react"
import {BioContext} from "./BioContext.jsx"

export default function Home(){

const myName = useContext(BioContext);
console.log(myName)
    return(
        <div>
            <h1>This is Context Provider {myName} </h1>
        </div>
    )
}