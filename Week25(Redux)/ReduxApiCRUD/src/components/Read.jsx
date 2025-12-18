import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { showData } from "../features/userDetailes.slice"
import { deleteUser } from "../features/userDetailes.slice";
import { Link } from "react-router";
import CustumModel from "./CustumModel";


export default function Read() {
    const dispatch = useDispatch()
    const { users, isLoading } = useSelector((state) => state.app);

    // getting id to catch the view button 
    const [id, setId] = useState(null);
    const [showElmenent, setShowElement] = useState(false);


    useEffect(() => {
        dispatch(showData());
    }, [])



    if (isLoading) {
        return <h2>Data Is Loading.....</h2>
    }

    return (


        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
            {showElmenent && <CustumModel
                id={id}
                showElmenent={showElmenent}
                setShowElement={setShowElement} />}
            <h2 className="text-2xl font-semibold mb-4 text-center">User Info</h2>


            {users &&
                users.map((data) => (
                    <div className="py-3 text-center " key={data.id}>
                        {/* Name */}
                        <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Name:{data.name}</span>
                            <span className="text-gray-900"></span>
                        </div>

                        {/* Email */}
                        <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Email:{data.email}</span>
                            <span className="text-gray-900"></span>
                        </div>

                        {/* Age */}
                        <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Age:{data.age}</span>
                            <span className="text-gray-900"></span>
                        </div>

                        {/* Gender */}
                        <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Gender:{data.gender}</span>
                            <span className="text-gray-900"></span>
                        </div>

                        <div className="bg-blue-500 rounded-xl my-5 py-2 flex gap-5 justify-center">
                            <button href="#" className="font-bold bg-white py-1 px-5 rounded"
                                onClick={() => [setId(data.id), setShowElement(true)]}
                            >View</button>

                            <button
                                onClick={() => dispatch(deleteUser(data.id))}
                                className="font-bold bg-white py-1 px-5 rounded">Delete</button>

                            <Link className="font-bold bg-white py-1 px-5 rounded"
                                to={`/edit/${data.id}`}

                            >Edit</Link>
                        </div>
                    </div>
                ))}


        </div>




    )
}