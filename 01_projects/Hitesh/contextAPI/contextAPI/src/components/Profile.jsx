import React,{useContext} from 'react'
import UserContext from "../context/UserContext"

// here how to access karenge using user State from ContextProvider 



export default function Profile(){
    const {user} = useContext(UserContext)

    if(!user){
        return <div>Plase login</div>
    }
    return <div>Welcome {console.log(user)} {user}  </div>
}

