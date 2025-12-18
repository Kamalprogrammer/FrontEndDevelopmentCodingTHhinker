// Q1: Print prime numbers using function 

let prime = (num)=>{
    let count = 0;
    for(let i=0;i<num;i++){
        if(num%i==0){
            count++;
        }
    }

    if(count>2){
        console.log(`${num} is a prime number`)
    }else{
        console.log(`${num} is not a prime number`)
    }
}

// prime(15)

function checkRange(num){
    for(let i=1;i<=num;i++){
        prime(i)
    }
}

checkRange(20)