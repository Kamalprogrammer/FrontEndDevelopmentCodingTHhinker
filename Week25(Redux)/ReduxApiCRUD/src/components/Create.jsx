import { useState } from "react"
import { useForm } from "react-hook-form"
import { useDispatch } from "react-redux"
import { useNavigate, useSearchParams } from "react-router"
import { createUser } from "../features/userDetailes.slice"


export default function App() {

    const dispatch = useDispatch();
    const [users, setUsers] = useState({})
    const navigate = useNavigate()



    const handleChange = (e) => {
        setUsers({ ...users, [e.target.name]: e.target.value })


    }
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("users", users)
        dispatch(createUser(users))
        navigate("/read")
    }

    return (
        <form action=""
            onSubmit={handleSubmit}

            className="max-w-md mx-auto text-center bg-white p-6 rounded-xl shadow-md space-y-4">
            {/* Name */}
            <div className="flex flex-col">
                <h2 className='text-center text-[2rem] font-bold text-blue-600 py-10'>Update Your Data Here </h2>
                <label htmlFor="name" className="font-medium text-gray-700 mb-1">
                    Name
                </label>
                <input
                    onChange={handleChange}
                    id="name"
                    name="name"
                    type="text"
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
                    onChange={handleChange}
                    id="email"
                    name="email"
                    type="email"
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
                    onChange={handleChange}
                    id="age"
                    name="age"
                    type="number"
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
                            onChange={handleChange}
                            type="radio" id="male" name="gender" value="male" />
                        <span>female</span>
                    </label>

                    <label htmlFor="female" className="flex items-center space-x-2">
                        <input
                            onChange={handleChange}
                            type="radio" id="female" name="gender" value="female" />
                        <span>Male</span>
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
    )
}