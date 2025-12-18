// 5. Closures 
// function + its laxical scope 

// clousers to its variable laxical scope. fn+its lexical scope 

// function outer(){
//     let count = 0;
//     return function inner(){
//         count++;
//         console.log(count)
//     }
// }

// let ans = outer();
// console.log(ans())
// console.log(ans())

// console.log(outer()) //function: inner
// // console.log(ans())



// 6. Timers in Js


console.log("start")
setTimeout(()=>{
    console.log("hello from SetTimeOut")
},2000)

console.log("mid")

setInterval(()=>{
    console.log("i am interval")
},1000)

console.log("end")



//7. Event Loop, Callstack, Single Treaded, Concurrent 

// event loop is a fundamental mechenism of js that helps js to performe ashynchornous operation. While 
// maintaining a synchrounous programming nature of language. 

// first();

// console.log("start")

// setTimeout(()=>{
//     first();
// },2000)


// console.log("mid");

// function third(){
//     console.log("3rd")
// }
// setInterval(()=>{
//     third();
// },5000)

// console.log("end")

// function first(){
//     console.log(first)
//     second();
//     var first = 1;
//     console.log(first)
// }

// setTimeour(()=>{
//     second()
// },10000)

// function second(){
//     console.log("error");
//     let second = 2;
//     return second;
//     console.log(`by from 2nd function`)
// }




// 8. Curring

function add(a){
    return function(b){
        return function(c){
            return function(d){
                return a+b+c+d;
            };
        };
    };
};



// let ans =  add(1)(2)(3)(4);

// console.log(ans)

let add = a=>b=>c=>d=>a+b+c+d;
let ans = add(1)(2)(3)(4)
console.log(ans)