export default function PropDriling(){
    return(
        <div>
            <h1>Hello Component A </h1>
            <ChildComponent data="react.js"/>
        </div>
    )
}


// making new compontent with same file

const ChildComponent=(props)=>{
    return(
        <section>
            <h1>Hello Component B</h1>
            <GrandChildComponent data={props.data}/>
        </section>
    )
}
const GrandChildComponent=(props)=>{
    return(
        <section>
            <h1>Hello Component C</h1>
            <GrandGrandChildComponent data={props.data}/>
        </section>
    )
}
const GrandGrandChildComponent=(props)=>{
    return(
        <section>
            <h1>i love {props.data}</h1>
           
        </section>
    )
}