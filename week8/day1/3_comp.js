//We are going to learn comparison Operator : Result: ture/false

// ==(equal to), (===strictyly equal), (!=(not equal to))

// == --> compare actual values of both side
a= false, b= 0, c = true, d = 1, e = 10;

console.log(a==b);  //true
console.log("a"==true); //false
console.log("a"==true);  //false
console.log("1500"==true) //false
console.log(a==b); //true


//===( it capare values + Data Type)

console.log(1===true); //false
console.log(1===1.5);  //false
// console.log(`this is number to number`,1.5===1)


// (!=)  Not equal to 

console.log(1!=false); //true
console.log(1!==false); //true

// It compares two values and returns
// true if:
// The values are not equal, OR
// The types are different
// false if:
// The values are equal AND
// The types are the same