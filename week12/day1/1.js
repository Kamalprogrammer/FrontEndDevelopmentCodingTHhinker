// 1. falsy Values
// 0
// false
// ""
// undefined
// null 
// NaN

// 2. Ternary Operators
// syntax: condition?"true value": "False value"

let x = "hello" ? console.log("1") : console.log("20");

let y = "yes" ? console.log("he is ready to go on trip") : console.log("he's not ready");


// 3. Nullish Operators (??)

// // let name = null;
// let userName = name ?? "Guest";
// console.log(userName); // 👉 "Guest"



console.log("ram" ?? undefined);//ram 
console.log(undefined ?? null);//null
console.log(null ?? undefined);//undefined
console.log(null ?? "shyam")//shyam
console.log("ram" ?? "shyam")//ram


// rest and Spread Operator 
// a. spread Opertor 
let arr = [1, 2, 3, 4]
console.log([...arr, 5])
console.log([...arr])


let obj = {
    a: 1
}

console.log({ ...obj, "b": 2 });//it will spead the object and add b as key and 2 as its value 
console.log({ ...obj })


// b. Rest Operator 

function add(x, ...y) {
    console.log(x);
    console.log(y);
}

add(1, 4);
add(1, 3, 5);


// 5. Inbuilt Functions 
// Recap Concatination 
// 1. falsy Values
var num = 101;
let bag = "";
bag += num;

console.log(bag, typeof bag);

let ans = num.toString();
console.log(ans)

// 2. String ------> number

var nm = "123";
let ans1 = Number(nm);
let ans2 = parseInt(nm);
let ans3 = +nm;

console.log(ans1,typeof ans1);
console.log(ans2, typeof ans2)
console.log(ans3,typeof ans3);

// 3. indexOf()
// it is used to get index of any element from array 
let arr1 = [1,2,3,1];
console.log(arr1.indexOf(2));

// 4. join(), split()
// 5. shift(), unshift()
// 6. push(), pop()


