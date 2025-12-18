import React from 'react'
import logo from "../assets/logoipsum-409.png"
import { Link } from 'react-router'
import { useSelector } from 'react-redux'
import Create from "./Create.jsx"
export default function Navbar() {

    const alldata = useSelector((state) => state.app.users)
    
    return (
        <div className='w-screen h-2rem flex items-center justify-between bg-gray-100 p-4 shadow'>

            <a href="#" className="text-xl font-semibold text-gray-800">
                Redux CRUD
            </a>
            <Link to={'/create'}>Create Post</Link>
            <Link to={'/read'}>All Post:{alldata.length}</Link>

            <form className="flex items-center space-x-2">
                <input
                    type="search"
                    placeholder="Search"
                    aria-label="Search"
                    className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button
                    type="submit"
                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                >
                    Search
                </button>
            </form>

        </div>

    )
}
