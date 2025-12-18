// create an object with propetise like name, age, and marks and a methode getDetails() that returns the student's name and na,e in a string 
// formate. (regular)
// method getAge() that return the student's name and age in a string formate. (arrow)

let obj=  {

    name : "kamal",
    age : 23,
    marks : 85,

    // it is also called methode of an object 
    getdetails: function(){
        return `name is ${this.name} and age is ${obj.age}`;
    },
    getAge:()=>{
        return `name is ${this.name} and marks is ${obj.marks}`;
    },


};

// console.log(obj.data[getdetails()]);
console.log(obj)
console.log(obj.getdetails())
console.log(obj.getAge()) 