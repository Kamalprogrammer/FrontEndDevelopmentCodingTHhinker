import { useState, useCallback, useEffect, useRef } from "react"
import UseMemo from "./components/UseMemo";


function App() {
  const [length, setLength] = useState(5)
  const [numAllowd, setNumAllowd] = useState(false);
  const [charAllowd, setCharAllowd] = useState(false);
  const [password, setPassword] = useState("")





  //useCallback ka use optimization ke liye kia jata hei 
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllowd) {
      str = str + "0123456789"
    }
    if (charAllowd) {
      str = str + "!@#$^&*(){}:><"
    }

    // choois any charachter from this pssword 
    for (let i = 1; i <= length; i++) {
      // it will provide character index
      let char = Math.floor(Math.random() * str.length + 1);
      pass = pass + str.charAt(char);
    }
    setPassword(pass);
  }, [length, numAllowd, charAllowd, setPassword])


  // copying data using useRef

  const passwordRef = useRef(null)

  const copyPasswordToClipBoard = useCallback(() => {
    // to display selected items 
    passwordRef.current?.focus();
    passwordRef.current?.setSelectionRange(0, 10);

    window.navigator.clipboard.writeText(password)

  }, [password])

  // 
  useEffect(() => {
    passwordGenerator()
  }, [length, numAllowd, charAllowd, passwordGenerator]);




  return (




    <div
      className="m-auto w-screen h-auto "
    >

      {/* <div className="
    w-full max-w-md  mx-auto shadow-md rounded-lg px-4 my-8 text-orange-700 bg-gray-500
    ">

        <div className=" m-auto">
          <p className="text-center text-white font-bold py-5">Password Genrator </p>
          <div className="flex  gap-0 justify-between  bg-white rounded-2xl ">
            <input type="text"
              value={password}
              placeholder="Password"
              ref={passwordRef}
              className="px-5 text-blue-600 w-full"

              readOnly
              // it will make only this one that read no one can edit it 
              name="" id="" />

            <button
              onClick={copyPasswordToClipBoard}
              className=" px-5 py-3 text-white bg-blue-500">Copy</button>
          </div>
          <div className="bg-white flex  gap-3 px-5 py-3 rounded-lg mt-5">
            <div>
              <input
                type="range"
                min={1}
                max={100}
                value={length}
                className="cursor-pointer"

                onChange={(e) => { setLength(e.target.value) }}

              />
              <label >Length: {length}</label>
            </div>
            <div>
              <input
                type="checkbox"
                defaultChecked={numAllowd}
                id="numberInput"
                onChange={() => {
                  setNumAllowd((prev) => !prev)
                }}

              />
              <label htmlFor="numberInput" >Number Allowed</label>
            </div>
            <div>
              <input
                type="checkbox"
                defaultChecked={charAllowd}
                id="CharacterInput"
                onChange={() => {
                  setCharAllowd((prev) => !prev)
                }}

              />
              <label htmlFor="CharacterInput" >Character Allowed</label>
            </div>
          </div>
        </div>
      </div> */}

      <UseMemo/>

    </div>

  )
}

export default App
