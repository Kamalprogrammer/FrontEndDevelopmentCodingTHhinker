import Greet from './components/Greet';
import Button from './components/Button';
import String from './components/String';
import Jsvar from './components/Jsvar';
import Func from './components/Func';
import './App.css'

function App() {


  return (
    <>
    <String/>
      <h1>Hello World </h1>
      <Greet />
      <Button/>
      <Button/>
      <Jsvar/>
      <Func/>
    {
    /* we can also call here 
     */}
     {/* {<bt/>} */
      // btn()
      }
    </>
  )
}

export default App;
