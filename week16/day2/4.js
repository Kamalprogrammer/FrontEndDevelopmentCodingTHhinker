// ExcutionContext 

// Global Execution Conetxt : 

one()
console.log("start")

function one(){
    console.log(one);
    second();
    var one= 1;
    console.log(one);
}

function second(){
    console.log("second");
    let second = 2;
    console.log(second);
}

console.log("end")
console.log(one())//undefined because function is not returning any value: 