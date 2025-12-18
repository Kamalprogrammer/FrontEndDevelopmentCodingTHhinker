export default function Avt(props) {
    console.log(props);// or Props ki jagah kuchh  bhi likh sakte hei 
    return (
        <div style={{ border: "1px solid white", padding: "20px", margin: "10px" }}>
            <h1>Name:{props.name} </h1>
            <h2>Age: {props.age}</h2>
            <h3>Active: {props.active ? "yes" : "No"}</h3>
            <h4>Hobby: {props.hobby[1]}</h4>
            <h5>Movie: {props.movie.one}</h5>
        </div>
    )
}