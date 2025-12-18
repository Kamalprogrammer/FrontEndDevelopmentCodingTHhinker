// console.log(""==true);//false
// console.log("aman"==4);//false
// console.log("hello"==null);//false
// console.log("null"==undefined); //false
// console.log("" == undefined); //false
// console.log("abc"==NaN);//false
// console.log(NaN==NaN); //false-----------
// console.log("null"==true); //false
// console.log(""==false); //true
// console.log("abc"==NaN); //false
// console.log(undefined!==false); //true


// 1.Check if a number x is less than or equal to another number y. Print true or false.
// var x = 20;
// var y = 10;
// if(x>y){
//     console.log(true)
// }else if(x== y){
//     console.log("Equal")
// }else{
//     console.log("false")
// }



// 2.Write a program that takes a number and prints whether it's in the range: 0–5, 6–10, or 11–100.


// let x = 99;

// if (x>=0 && x<=5) {
//     console.log("it is between 1-5")
// } else if(x>=6 && x<=10) {
//     console.log("it is between6-10")
// } else if(x>=11 && x<=100){
//     console.log("it is betweeen 11-100")
// }else{
//     console.log("nothing")
// }


// 3.  Write a JavaScript program to check whether a given year is a leap year.

//  logic: year must be divisible by 4 and if divisible by 100 then it must me divisible by 400 


let year = 2025;

if((year%4==0) && (year %100!=0) || (year%400==0)){
    console.log("It is leap year")
}else{
    console.log("it is not a leap year ")
}