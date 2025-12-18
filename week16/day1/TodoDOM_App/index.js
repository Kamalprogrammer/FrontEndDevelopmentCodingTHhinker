let todoarr = JSON.parse(localStorage.getItem("todo")) || [];

//it is saying that search for todo else make a black array 

let favarr = JSON.parse(localStorage.getItem("fav")) || [];
document.querySelector("form").addEventListener("submit", getdata);
displayTable(todoarr);


// let todoarr;
// if (localStorage.getItem("todo") == null) {
//   todoarr = [];
// } else {
//   todoarr = JSON.parse(localStorage.getItem("todo"));
// }


function getdata(e) {
  e.preventDefault();
  // console.log("hello");

  const taskName = document.querySelector("#task").value;
  const taskPriority = document.querySelector("#priority").value;

  // console.log(taskName, taskPriority);
  // let taskObj = {taskName:taskName,taskPriority:taskPriority}

  let taskObj = { taskName, taskPriority }; //ES6
  todoarr.push(taskObj);
  console.log(todoarr);

  localStorage.setItem("todo", JSON.stringify(todoarr));
  displayTable(todoarr);
}
// [{}, {}, {}, {}];
function displayTable(todo) {
  document.querySelector("tbody").innerText = "";
  todo.forEach((el) => {
    const row = document.createElement("tr");

    const td1 = document.createElement("td");
    td1.innerText = el.taskName;

    const td2 = document.createElement("td");
    td2.innerText = el.taskPriority;

    if (el.taskPriority == "High") {
      td2.style.backgroundColor = "red";
    } else {
      td2.style.backgroundColor = "green";
    }

    const td3 = document.createElement("button");
    td3.innerText = "Add to ❤️";

    td3.addEventListener("click", function () {
      console.log(el)
      favarr.push(el);
      localStorage.setItem("fav", JSON.stringify(favarr))
    })

    row.append(td1, td2, td3);
    document.querySelector("tbody").append(row);
  });
}
