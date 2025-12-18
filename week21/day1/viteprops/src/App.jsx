import Avatar from './components/Avatar'
import Avt from './components/Avt'
import Greet from './components/Greet'
import Func from './components/Func'
import Demo from './components/Demo'
import './App.css'
import Prop2 from './components/Prop2'
import NewPrectice from "./components/NewPrectice"

function App() {
  const arr = [1,2,3,4,5]
  let ans = arr.map((el)=><li>{el}</li>);

   return (
    <div className="App">
    {/* <Greet/>
    <ul>{ans}</ul>
    <ol>{ans}</ol>
      <Avatar/>
      <Avt
        name="Inron Man"
        age={10}
        active={true}
        hobby={["cricket", "basketball", "football"]}
        movie={{ one: "One", two: "Two", three: "three" }}
      />


      <Avt
        name="Thor"
        age={20}
        active={false}
        hobby={["basketball"]}
        movie={{ two: "Two", three: "three" }}
      />
      <Func/>

      <Demo
      name="Kamal Vishwakarma"
      address="Kuakheda Damoh MP"
      dob="05/11/2001"
      skill = {["Content_Writing, ", "SEO, ", "HTML, "," CSS, "," JS, ", "ReactJs "]}
      />
      <Demo
      name="Sourabh Vishwakarma"
      address="Kuakheda Damoh MP"
      dob="06/05/2004"
      skill = {["Content_Writing, ", "SEO, ", "HTML, "," CSS, "," JS, ", "ReactJs "]}
      /> */}


      <Prop2
        title="Skillswale"
        details="India's Best Developement Agency and Custum S/F Developement companey "
       

      />

      {/* <NewPrectice/> */}
    </div>
  )
}

export default App;