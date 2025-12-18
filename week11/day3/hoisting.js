// Hoisting : it is supported by var & simple function only 


add(1,2)
sub(3.5) //because we can not call/invoke arrow function before initilization of the function

function add(){
    console.log("a+b")
}

let sub = (a,b) =>{
    console.log("a-b")
}