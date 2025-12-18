var arr = new Array(5);
console.log(arr[1]); // jo element nahi hei use search krne par Undefined aataa hei 

arr[2] = "hello";
console.log(arr); // <2 empty items> hello<2 emplty arr>


// Array is a collection of different type of Data Type 

let arr = [1,2,4,"kamal",null, undefined];
console.log(arr);





// data structure always have only 4 operator CRUD(Create, Read, Update, delet)

// CRUD , Create, Read, Update, Delete
// 1. Create/ Write
var arr1 = [1,2,3,4,"ramu", "kumar", null, undefined];
console.log(arr1); 


// 2. Read
console.log(arr1)
// read specific value through index(posiiton)

console.log(arr[2]);

//3. Update / Add  / Chane

arr1[1] ="ramlakhan"; // adding at specific index
console.log(arr1); 

arr1.push("badda bahi"); //add element at right hand side at the last index
console.log(arr1);

arr1.unshift("start"); //add at left hand side/ in the start of arry
console.log(arr1);



// 4.Delere / Remove 

const fruits = ["Banana", "Orange", "Apple", "Mango"];
console.log(fruits.pop()); //mango

const fruits2 = ["Banana", "Orange", "Apple", "Mango"];
let fruit = fruits2.shift();
console.log(fruit) //banana






