// creating an object 



//diclaring symbol

const mySym = Symbol("keySymbol");
const jsUser  = {
    name: "kamal",
    "fullName": "Kamal Vishwakarma",
    age: 23,
    [mySym]: "newKey",//this is symbol 
    location: "jaipur",
    email: "kamal786002@gmail.com",
    isLogIn: false,
    lastLoginDay: ["Monday", "Saturdat"]

}

console.log(jsUser);//acessing complete object
console.log(jsUser.name); //not riht way 
console.log(jsUser["fullName"]) //here key is also a string just like line numver 5 
//if it is liek that then we have to acess it in this way 


//acessing symbol varibale


// console.log(typeof jsUser.mySym); //outPut: newKey but we want "KeySymbol"
// console.log(jsUser[mySym]) //right syntex
// console.log(typeof jsUser[mySym]) //right syntex


// let mySymbol = Symbol("myUniqueKey");

// // Log the symbol itself
// console.log("Symbol value:", mySymbol);


// update keys

jsUser.email = "hariom@gmail.com";
console.log(jsUser);

// object frees 


jsUser.greeting = function(){
    console.log("i am a function under object")
}

console.log(jsUser.greeting); //snonymus function refrence error  
console.log(jsUser.greeting()); //undefined

// we can also place one key value using function

jsUser.greeting2=function(){
    console.log(`name is: ${this.name}`);
};

console.log(jsUser.greeting2());
