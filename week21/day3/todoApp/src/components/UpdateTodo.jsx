import { useState } from "react"
export default function UpdateTodo({todoArr,onUpdate}){
    const [isEditing, setIsEditing] = useState(false)
    const[newText, setNewText]  = useState(todoArr)
console.log(todoArr)
    const handleSave = ()=>{
        if(newText.trim()){
            onUpdate(todoArr.id,newText);
            setIsEditing(false);
        }
    }
    return(
        <div>
            {isEditing ?(
                <div>
                    <input type="text"
                    value={newText} 
                    onChange={(e)=>setNewText(e.target.value)}/>
                    <button onClick={handleSave}>Save</button>
                </div>
                
            ):(
                <div>
                    {/* <span>{todoArr.text}</span> */}
                    <button onClick={()=>setIsEditing(true)}>Edit</button>


                </div>
            )}
        </div>
    )
}