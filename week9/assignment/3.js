
// //  3.Write a program that prints all prime numbers between 1 and 100.
// // first Let number from 1 to 100

for(let num = 2;num<=100;num++){
    let isPrime =true;

    // check all fectors 
    for(let i=2;i<=num;i++){
        if(num%i==0){
            isPrime= false;
            break;
        }
    }

    if(isPrime){
        console.log(num);
    }
}


// var num = 100;


// for(i=2;i<=100;i++){
//     if(num%i==0){
//        console.log(i)
//     }else{
//         console.log("Not Prime")
//     }
// }


