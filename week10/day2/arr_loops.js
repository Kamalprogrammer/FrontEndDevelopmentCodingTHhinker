// simple for loop (it gives arr[index])

// let arr = [1,2,3,4,5,6,7];
// for(let i=0;i<arr.length;i++){
//     console.log(i, arr[i]);
// }


// // for..of...Loop
// // val: identifiers
// for(let val of arr){
//     // console.log(val)
//     console.log(arr)
// }




// non primitibe datatype (It will store the Refrence Address of Memmory value se koi lenden nahi )
let arr2 = [1,2,3,4,5];

arr3 = arr2; //arr3 = 1,2,3,4,

arr2.pop()  //arr2 = 1234 (value)
arr3.push(5) //12345(value)


//dono ka refrence wahi rahega of value new rahegi 1,2,3,5 (dono ke liye )

console.log(arr2) // 1,2,3,5
console.log(arr3) // 1,2,3,5



//Primitive Datatype 

// let name = "ramlal"
// name1 = name;

// name1 = "shyamlal"
// name = "krishnalala"

// console.log(name) //k
// console.log(name1) //s