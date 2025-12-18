function display() {
    console.log("this function is comming from components in React Js ");
}

export default function Func(){
    return (
        <>
            <button onClick={display}>Click Me</button>
        </>
    )
} 