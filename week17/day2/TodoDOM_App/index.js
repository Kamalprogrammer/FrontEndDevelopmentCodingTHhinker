// // document.querySelector("form").addEventListener("submit",getdata);

// // we are going to take data from api  


// function getdata(e){
//     e.preventDefault(); //to save data after submit
//     // console.log("hello")
//     // on submit is will apear into console
//     const taskName = document.querySelector("#task").value;
//     const taskPriority = document.querySelector("#priority").value;

//     //here we taking values of task, priority

//     let taskobj = {
//         taskName:taskName, taskPriority:taskPriority
//     }
//     console.log(taskobj)

//     // here we are storing our data into obj to sent to the element in bulk 

//     displayTable(taskobj)
//     // this function will take taskObj as attribute and will save when it called 

// }
// // here we will create an tr and td to internt data into it 
// function displayTable(taskObj){
//     const row = document.createElement("tr");

//     const td1 =document.createElement("td");
//     td1.innerText = taskObj.taskName;

//     const td2 = document.createElement("td");
//     td2.innerText = taskObj.taskPriority;

//     const td3 = document.createElement("td");
//     td3.innerText = "Add to Fav💓";



//     // here we are appending data into row or TR
//     row.append(td1,td2,td3);
//     document.querySelector("tbody").append(row)




//     if(taskObj.taskPriority == "High"){
//         td2.style.backgroundColor= "pink";
//     }else{
//         td2.style.backgroundColor ="green";
//     }




// }

fetch("https://jsonplaceholder.typicode.com/todos")
    .then((res) => res.json()) //it will return a promise
    .then((data) => displayTable(data))

function displayTable(arr) {
    arr.forEach((el) => {

        const row = document.createElement("tr");
        const td1 = document.createElement("td");
        td1.innerText = el.id;

        const td2 = document.createElement("td");
        td2.innerText = el.title;

        const td3 = document.createElement("td");
        td3.innerText = el.completed;

        const td4 = document.createElement("td");
        td4.innerText = el.userId;

        row.append(td1, td2, td3, td4);
        document.querySelector("tbody").append(row);

    });
}