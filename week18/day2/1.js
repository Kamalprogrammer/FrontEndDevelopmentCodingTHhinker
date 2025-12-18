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



let ans = data.reduce((acc, el) => {

    if (acc[el.name] == undefined) {
        acc[el.name] = [] //here name an emty array
        acc[el.name].push(el.subject) //push found element into array if find
    } else {
        acc[el.name].push(el.subject); //yadi milta hei tab bhi hm push karenge 
    }
    return acc
}, {})

console.log(ans);



// 4. 
let john = { name: "John", surname: "Smith", id: 1 };
let pete = { name: "Pete", surname: "Hunt", id: 2 };
let mary = { name: "Mary", surname: "Key", id: 3 };

let users = [ john, pete, mary ];


let usersMapped = users.reduce((acc,el)=>{
  // if(acc[el.name])= [];
  console.log(el)
  acc.push({fullName:`${el.name} ${el.surname}`, id:el.id})
  return acc
},[])
/* 
end result/sample output: 
usersMapped = [
  { fullName: "John Smith", id: 1 },
  { fullName: "Pete Hunt", id: 2 },
  { fullName: "Mary Key", id: 3 }
]
*/

console.log(usersMapped);    


/*
 form a new array using the users array
 the new array is expected to have objects with the following properties:
  - fullName: <name><space><surname> 
  - id: <id>
 check the end result / sample output in the comment above. 
*/
