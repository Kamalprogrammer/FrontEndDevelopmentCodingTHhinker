// JSON data vs JS Object 


// JS Obj
let obj = {
    name:"ajay",
    age: 10
};


// JSON data(obj)
let jsonObj = '{"name:"ajay, "age": 10}'
console.log(typeof obj, typeof jsonObj );//object, string

// methode M-1 (JSON.stringify): it is used to covert json into string 

let jsonobj1 = JSON.stringify(obj);
console.log(newJson, typeof jsonobj1)


// M-2: JSON.parse: to covert string into object 

let obj1 = JSON.parse(jsonobj1)
console.log(obj1, typeof obj1)
