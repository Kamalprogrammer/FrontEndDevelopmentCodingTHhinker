
// array HOF Methods(Map, Reduce, Filter, sort, ForEach)

// a. map
let arr = [1,2,3,4,5];
arr.map((element,index,arrayValues)=>{
    console.log(element,index,arrayValues);
})

let ans = arr.map((a)=>{
    console.log(a+10);
    return a*2;
});

console.log(ans)


// b. Filter

// let arr1 = [1,2,3,4,5];
// let ans1 = arr1.filter((el)=>{
//     if(el % 2 ==0){
//         return el;
//     }
// })

// let ans1 = arr1.filter((el)=> el%2==0);
// console.log(`after arr.filter ${ans}`);



//c. ForEach 

let arr2 = [1,2,3,4,5];
let ans2 = arr.forEach((el)=>{
    // console.log(el+5);
    return el;
})

console.log(`after for each methode ${ans2}`);


// d. sort 

let arr3 = [1,10,2,4,0];
// let ans3 = arr3.sort((a,b)=>a-b) //to print acending order 
let ans3 = arr3.sort((a,b)=>{b-a}); //to sort in decending order 

console.log(`after soft methode ${ans3}`);



// e. assignment
let ip = ["apple", "banana", "apple","carrot"];

// e. Reduce 
let arr4 = [1,2,3,4,5];
let ans4 = arr4.reduce((acc,el)=>{
return acc+el;
},0) 

console.log(ans4);

let ans5 = arr4.reduce((acc,el)=>{
    return acc + el;
},"")

// console.log(`arr5 after reduce ${ans5}`);


