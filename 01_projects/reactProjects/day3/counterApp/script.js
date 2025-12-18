

// document.getElementById("app").innerHTML = `
// <h1>Hello JavaScript!</h1>
// `;

const Root = document.getElementById("app");

function Button(properties) {
  const { text, onClk } = properties;
  const btn = document.createElement("button");
  btn.innerText = text;
  btn.onclick = onClk;
  return btn;
}


const head = document.createElement("h1");
head.innerText = "Content 0"
var counter = 0;

const Add = Button({
  text: "Add",
  onClk: () => {

    counter += 1;
    head.innerHTML = `Value is: ${counter}`;
  },
});

const Reduce = Button({
  text: "Reduce",
  onClk: () => {
    counter = counter - 1
    head.innerHTML =  `Value is: ${counter}`
  },
});
const Title = head;

Root.append(Title, Add, Reduce);
