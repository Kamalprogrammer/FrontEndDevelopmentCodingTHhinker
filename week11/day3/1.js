// fucntion expression 

// let x = function hello(){
//     console.log("hello")
// }

// console.log(x)//it will return function 
// console.log(x())


// 5. Arrow Function 

// let world= () =>{
// console.log("arrow function")
// }

// world();


// Spred Operator ...

// it used to maintain the previous state and can add new elements and can manager that data 

const data = (list)=>{
    for(let key in list)
        console.log(list[key])
}

const arrData = ["kamal", "sonu"];
const newArr = [...arrData, "vishwakarma", "sunil"]
// console.log(newArr)


data(newArr)