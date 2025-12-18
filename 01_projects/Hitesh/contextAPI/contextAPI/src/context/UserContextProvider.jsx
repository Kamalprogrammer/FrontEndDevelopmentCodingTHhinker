import React from 'react'
import UserContext from './UserContext'

const UserContextProvider=({children})=>{
    const[user,setUser] = React.useState(null)

// user ke through data lena or setUser ke through data send krna hoga 

    return(
        <UserContext.Provider value={{user,setUser}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider