let users =[
    {id:1, name:"jhone"},
    {id:2, name:"Pete"},
    {id:3, name:"Mary"}
] 


let newarr = users.reduce((acc,el)=>{

    acc[el.name] = el.id;
    return acc;
},{})

console.log(newarr)



// let users = [
//     {age:16},
//     {age:20},
//     {age:23},
//     {age:30}
// ]


// let newArr = users.reduce((acc,el)=>{
    
//     acc.push(el.age);
//     return acc;

// },[])

// console.log(newArr)


let data = [
  { name: "John", subject: "Javascript" },
  { name: "John", subject: "HTML" },
  { name: "John", subject: "CSS" },
  { name: "Pete", subject: "Java" },
  { name: "Pete", subject: "English" },
  { name: "Pete", subject: "Maths" },
  { name: "Mary", subject: "Rust" },
  { name: "Mary", subject: "Elm" },
];


// 4. 

let ans =data.reduce((acc,el)=>{
//   if (!acc[item.name]) {
  //   acc[item.name] = [];  // create a new array for this name if not already present
  // }
  // acc[item.name].push(item.subject);  // push the subject into the array
  
  if(!acc[el.name]){
    acc[el.name]=[];
  }
  
  acc[el.name].push(el.subject);
  return acc;
},{})
console.log(ans);
/*
Expected output:
{
  John: ["Javascript", "HTML", "CSS"],
  Pete: ["Java", "English", "Maths"],
  Mary: ["Rust", "Elm"]
}
*/

/*
 - Use proper array methods to create an object from the data arrray.
 - from the data, the name would become the key of the new object.
 - keys must be unique, one key per user.
 - the value would be an array of their subjects.
*/