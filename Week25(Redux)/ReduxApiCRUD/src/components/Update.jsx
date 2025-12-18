import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router"
import { updateUser } from "../features/userDetailes.slice";
import { Navigate } from "react-router";

export default function Update() {
    const dispatch = useDispatch()
    const { id } = useParams();
    console.log("id fromparams:", id)

    const { users, isLoading } = useSelector((state) => state.app)
    console.log(users)


    const [updateData, setUpdateData] = useState();
    console.log("updateData:", updateData)
    // searching for SingleUser using id

    useEffect(() => {
        if (id && users) {
            const singleUser = users.filter((el) => el.id === id);
            setUpdateData(singleUser[0]);
            // console.log(updateData)
        }
    }, [id])

    const newData = (e) => {
        setUpdateData({ ...updateData, [e.target.name]: e.target.value })
        console.log(updateData);

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(updateUser(updateData))
        Navigate("/read")
    }



    return (
        <div>
            <form action=""
                onSubmit={handleSubmit}

                className="max-w-md mx-auto text-center bg-white p-6 rounded-xl shadow-md space-y-4">
                {/* Name */}
                <div className="flex flex-col ">
                    <h2 className='text-center text-[2rem] font-bold text-blue-600 py-10'>Update Your Data Here </h2>
                    <label htmlFor="name" className="font-medium text-gray-700 mb-1">
                        Name
                    </label>
                    <input
                        onChange={newData}
                        id="name"
                        name="name"
                        type="text"
                        value={updateData && updateData.name}
                        placeholder="Enter your name"
                        className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Email */}
                <div className="flex flex-col">
                    <label htmlFor="email" className="font-medium text-gray-700 mb-1">
                        Email
                    </label>
                    <input
                        onChange={newData}
                        id="email"
                        name="email"
                        type="email"
                        value={updateData && updateData.email}
                        placeholder="Enter your email"
                        className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>



                {/* Age */}
                <div className="flex flex-col">
                    <label htmlFor="age" className="font-medium text-gray-700 mb-1">
                        Age
                    </label>
                    <input
                        onChange={newData}
                        id="age"
                        name="age"
                        type="number"
                        value={updateData && updateData.age}
                        placeholder="Enter your age"
                        className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Gender */}
                <div>
                    <label className="font-medium text-gray-700 mb-2 block">Gender</label>
                    <div className="flex items-center space-x-4">
                        <label htmlFor="male" className="flex items-center space-x-2">
                            <input
                                type="radio"
                                id="male"
                                name="gender"
                                value="male"
                                checked={updateData && updateData.gender?.toLowerCase() === "male"}
                                onChange={newData}
                            />
                            <span>Male</span>
                        </label>

                        <label htmlFor="female" className="flex items-center space-x-2">
                            <input
                                type="radio"
                                id="female"
                                name="gender"
                                value="female"
                                checked={updateData && updateData.gender?.toLowerCase() === "female"}
                                onChange={newData}
                            />
                            <span>Female</span>
                        </label>
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"

                    className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
                >
                    Submit
                </button>
            </form>

        </div>
    )
}