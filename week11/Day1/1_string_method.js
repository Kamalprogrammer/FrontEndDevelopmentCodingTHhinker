// diclaring the string 

let str = "Kamal Vishwakarma";
console.log(str)


// fint the length of the string 

console.log(str.length)

// Code 3: Find whether the user enters the valid length password of 
// at least 6 character.

let pwd = "kamal@1234"
if(pwd.length<6){
    console.log("INVALID: Please enter min 6 charecters")
}else{
    console.log("Valid Password")
}

// Code 4: Run loop and print each character of String.
let bStr = " "
for(let i=0;i<str.length;i++){
    bStr = bStr + str[i];
}
console.log(bStr);


// Code 5: Run loop on the string and add each character to the third 
// variable and print that variable


let newStr = "kamal2 ";
let inst = "Skillswale ";

for(let i=0;i<inst.length;i++){
    newStr = newStr+inst[i];
}

console.log(newStr);


// Code 6: Store “Coding” in String and array

let str2 = "Coding Thinker"
console.log(str2[0]);
console.log(str2)

let arrStr = ["C","o","a","d","e","r"];
console.log(arrStr)
console.log(`value at index 2 is ${arrStr[2]}`)


// Code 7: Update Character in String
// we can not update string but we can update a array 

let str3 ="Absorbtion"
str3[0]="O";
console.log(str3[0])
console.log(str3)


let arrStr3 = ["W","a","W","a"]
arrStr3[0] = "A"

console.log(`value at index 0 is ${arrStr3[0]} and updated array is ${arrStr3}`)

 


// Code 9: Update String using array and third variable. [First 
// Method]