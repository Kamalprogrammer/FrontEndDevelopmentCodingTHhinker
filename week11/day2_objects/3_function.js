// function

function greet(){
    console.log("wellcome wellcome wellcome")
    // block of code to execute
}
// function calling 
greet();




// function with no perameter 

function add(){
    console.log(3)
}

add()


function multi(a,b){
    // console.log(a*b)
    return a*b
}
let ans = multi(5,12)
console.log(ans)
// multi(5,12);


// function with return keywork 



function div(){
    console.log("hello")
}


console.log(div());
// Note: 
// console.log value store nahi krta hei 


function div1(){
    console.log("hello")
    return 1
}

console.log(div1())