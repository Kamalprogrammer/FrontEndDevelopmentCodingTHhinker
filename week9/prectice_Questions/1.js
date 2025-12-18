// let num ="";

// for(let i=0;i<10;i++){
//    num = num+ i + "";
// }
// console.log(num);



// var n = 5;
// var bag = " ";
// for (i = 0; i <= n; i++) {

//    for (j = 5; j <= n; j++) {
//       bag = bag + "*";
//       console.log(bag+ "*")
//    }
// }



// let x= 0, y = 1;
// let num = 5; 

// console.log("Fibonacci Series:");
// for (let i = 0; i < num; i++) {
//   console.log(x);
//   y = x + y;
//   x = y - x;
// }



const febo = ()=>{
   let a = 0;
   let b = 1;
   for(i=1;i<=5;i++){
      a = a+b;
      b =a-b;
      console.log(a)
   }
}

febo()
