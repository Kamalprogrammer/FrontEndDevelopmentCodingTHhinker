// Hoisting 
// console.log(name); //undefined due to hoisting 
// // var name = "iron man";
// console.log(name);// iron man




// console.log(name);//error due to hoisting
// let name = "iron man";
console.log(name); //ireon man



// console.log(name); //err

// const name = "iron man";
// console.log(name); //data

// // Hoisting:  it is a concept in which varibale (var, regular function) and regular function will aloocate memory before initialization 



name(); //hello from name due to hoisting

function name(){
    console.log("hello from name ")
}

name();//data


// //using arror function 

// name()
// const name=()=>{
//     console.log("hello from name ")
// }

// name();
