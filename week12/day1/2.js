// 7. slice and Splice

let arr = [1,2,3,4,5,6];
let ans = arr.slice(1,3)//slice (start index, end = end-1 index)
console.log(arr)
console.log(ans)

let arr1 = [1,2,3,4,5,6];
let ans1 = arr1.splice(1,2)//splice (start index, iteam/value)
console.log(arr1)
console.log(`after splice ${ans1}`)

// 8. toLowerCase(), toUpperCase()

let str = "abCd";
let lans = str.toLowerCase()
let uans = str.toUpperCase()
console.log(`after lower case ${lans}`)
console.log(`after uppercase ${uans}`)

// callback and higher order function 

console.log("starting...");
function HOF(callback){
    console.log("Hello from HOF function");
    callback();
    console.log("Byy from HOF function");
}

function greet(){
    console.log("hello from callback fucntion");
    console.log("hello from callback function");
}

HOF(greet);

console.log("ending")