// here we will learn how to send data 

import React, { useState, useContext } from 'react'
import UserContext from '../context/UserContext'

export default function () {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    // to send data  ... this setUser is comming from UserContextProvider 
    const {setUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        setUser(username, password)
    }



    return (
        <div>
            <h2>Login Page</h2>
            <input type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder='username'/>

            <input type="text"
                placeholder='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleSubmit}>Submit</button>
        </div>
    )
}