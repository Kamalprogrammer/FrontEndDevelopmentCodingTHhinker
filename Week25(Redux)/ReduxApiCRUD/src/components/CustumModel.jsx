import { useSelector } from "react-redux"
import "./CustumModel.css"
export default function CustumModel({id, showElmenent, setShowElement}){

    const allUsers = useSelector((state)=>state.app.users)
    console.log("data is came at card ",allUsers)

    const singleUser = allUsers.filter((el)=>el.id === id)
    console.log("this is single user ",singleUser)

    return (
        <div className="mdoelBackground">

            <div className="modelContainer flex items-center flex-col justify-center">
                <button onClick={()=>setShowElement(false)} 
                    className="bg-blue-900 text-white font-bold py-2 px-8 rounded"
                    >Close</button>
                <div className="bg-black relative mt-2 w-full h-full flex flex-col items-center justify-center rounded-xl">
                    <h2 className="text-white text-[2rem] uppercase">{singleUser[0].name}</h2>
                    <h2 className="text-white text-[2rem] uppercase">{singleUser[0].email}</h2>
                    <h2 className="text-white text-[2rem] uppercase">{singleUser[0].age}</h2>
                    <h2 className="text-white text-[2rem] uppercase">{singleUser[0].gender}</h2>
                </div>
            </div>

        </div>
    )
}