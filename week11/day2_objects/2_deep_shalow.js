// // shallow copy vs Deep Copy 
// shallow copy(refrence paas), deep copy (value parse karte hei)

// //shalow copy 
// let obj = {
//     name: "kamal",
//     status: true,
//     selection:["one","two"]
// }


// //ye refrencing varibale hei jo refrence share krta hei 

// let obj1 = obj;
// obj1.name = "raj"
// obj.selection = "done"

// console.log(obj1)
// console.log(obj)




// deepcopy 

let jsobj = {
    name: "kamal",
    status: true,
    selection : ["one","two"]
}

let obj1 = JSON.parse(JSON.stringify(jsobj));

obj1.name = "raj"
jsobj.selection[0] = "done"


console.log(obj1)
console.log(jsobj)