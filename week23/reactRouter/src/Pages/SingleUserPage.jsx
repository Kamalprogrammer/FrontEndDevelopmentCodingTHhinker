import { useState, useEffect } from "react"
import { useParams } from "react-router-dom";
// we want that data should come from API 

export default function User() {
    const [user, setUser] = useState({});
    const val = useParams();
    console.log(val);
    //this will know Param Value that is mentioned in the network 

    //fetching data from API 
    const getData = () => {                //users/${el.id}
        return fetch(`https://reqres.in/api/users/${val.user_id}`, {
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
            <div>
                <div
                   
                   className="text-center flex flex-col m-5 bg-black text-white "
                >
                    <img  
                    className="bg-transparent w-50 self-center m-5 rounded-2xl shadow-md shadow-white/30  "
                    src={user.avatar} alt="" />
                    {/* <h1>{user.id}</h1> */}
                    <h2 
                    
                    className="mt-10"
                    >Name:{" "}{user.first_name}{" "}{user.last_name}</h2>
                    <p>Email id: {" "} {user.email}</p>
                    <p>vitae et accusamus consequuntur sapiente sunt qui atque cum mollitia ipsa officiis hic libero dolore, corrupti accusantium veniam esse consectetur quam ex inventore nulla officia? Itaque perferendis nulla velit aliquam!</p>
                    <hr />
                    
                    
                </div>
            </div>
        </>
    )
}