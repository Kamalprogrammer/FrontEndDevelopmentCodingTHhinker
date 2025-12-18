export default function Demo(props){
    return (
        <>
        <div className="Detail">
            <h3>Name: {props.name}</h3>
            <h3>Address: {props.address}</h3>
            <h3>DoB:{props.dob}</h3>
            <h3>Skills: {props.skill}</h3>
        </div>
        
        </>
    )
}