import { useState, useEffect } from "react"
import { Link } from "react-router-dom";

// we want that data should come from API 

export default function User() {
    const [user, setUser] = useState([]);

    //fetching data from API 
    const getData = () => {
        return fetch("https://reqres.in/api/users", {
            headers: {
                "x-api-key": "reqres-free-v1",
            },
        }).then((res) => res.json());
    };


    const fetchandGetUser = async () => {
        try {
            const data = await getData();
            setUser(data.data);
            console.log(data);
            console.log(user);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchandGetUser();
    }, [])
    return (
        <>
            <div 
            className="flex flex-wrap border-b-2 text-center justify-center "
            >
                {user.map((el) => (
                    <div


                        className="border-2 flex flex-col p-3"
                        key={el.id}
                        style={{
                            color: "black",
                            margin: "20px",
                        }}>
                        <img   
                        
                        className="pl-1"
                        src={el.avatar} alt="" />
                        {/* <h1>{el.id}</h1> */}
                        <h2>Name:{el.first_name}{el.last_name}</h2>
                        <p>Email Id: {el.email}</p>
                        <Link
                        
                        className="bg-blue-400 w-20 self-center rounded-b-sm text-white font-bold p-px "
                        to={`/users/${el.id}`}>More Info</Link>
                    </div>
                ))}
            </div>
        </>
    )
}