// import { useState, useCallback, useEffect, useRef } from "react"

// function App() {
//   const [length, setLength] = useState(8);
//   const [numberAllowed, setNumberAllowed] = useState(false);//check for numbers
//   const [charAllowed, setCharAllowed] = useState(false); //check for character 
//   const [password, setPassword] = useState("");

//   // here we are using a callback hook to store each value on single update 
//   const passwordGenerator = useCallback(() => {
//     let pass = "";
//     let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

//     if (numberAllowed) str += "0123456789";
//     if (charAllowed) str += "!@#$%^&*(){}~`"
//       ;
//     // seleting elements for password 
//     for (let i = 1; i <= length; i++) {
//       let char = Math.floor(Math.random() * str.length + 1)
//       pass += str.charAt(char)
//     }

//     setPassword(pass)
// }, [length, numberAllowed, charAllowed, setPassword])


//   useEffect(()=>{
//     passwordGenerator()

//   },[length, numberAllowed, charAllowed, setPassword])

//   //useRef: it allows to provide after selection effects like seleting data, other things
//   const passworRef = useRef(null);

//   const copyPasswordToClipBoard= useCallback(()=>{
//     passworRef.current?.select();
//     passworRef.current?.setSelectionRange(0,3)//it will select only 3 characters 

//     window.navigator.clipboard.writeText(password)

//   },[password])

//   return (
//     <>
//       <div
//         className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-8 bg-gray-600 text-orange-500">
//         <h1 className="text-white text-center text-xl ">Password Generator </h1>
//         <div className="flex shadow rounded-lg overflow-hidden mb-4 my-3">
//           <input type="text"
//             value={password}
//             className="outline-none w-full py-1 px-3 bg-white"
//             readOnly
//             ref={passworRef} 
//           />

//           <button
//           onClick={copyPasswordToClipBoard}
//             className="outline-none bg-blue-700 text-white px-3 py-.5 shrink-0"
//           >Copy</button>


//         </div>

//         <div className="flex gap-2 m-auto"> 
//           <div>
//             <input type="range"
//               min={6}
//               max={100}
//               value={length}
//               className="cursor-pointer"
//               onChange={(e) => { setLength(e.target.value) }}
//             />
//             <label htmlFor="">Length:{length}</label>
//           </div>
//           <div className="flex items-center gap-x-1">

//             <input type="checkbox"
//               defaultChecked={numberAllowed}
//               id="numberInput"
//               onChange={() => {
//                 setNumberAllowed((prev) => !prev);
//               }}

//             />
//             <label htmlFor="numberInput">Numbers</label>
//           </div>
//           <div className="flex items-center gap-x-1">

//             <input type="checkbox"
//               defaultChecked={charAllowed}
//               id="CharacterInput"
//               onChange={() => {
//                 setCharAllowed((prev) => !prev);
//               }}

//             />
//             <label htmlFor="CharacterInput">Character</label>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// export default App



import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("Weak");

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*(){}~`";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setPassword(pass);

    // --- Strength Calculation ---
    let score = 0;
    if (length >= 8) score++;
    if (length >= 12) score++;
    if (numberAllowed) score++;
    if (charAllowed) score++;

    if (score <= 1) setStrength("Weak");
    else if (score === 2) setStrength("Medium");
    else setStrength("Strong");
  }, [length, numberAllowed, charAllowed, setPassword]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, setPassword]);

  const passworRef = useRef(null);

  const copyPasswordToClipBoard = useCallback(() => {
    passworRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-center text-black mb-6">
          🔐 Password Generator
        </h1>

        {/* Display + Copy */}
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-2 px-3 bg-gray-200 text-black text-lg"
            readOnly
            ref={passworRef}
          />
          <button
            onClick={copyPasswordToClipBoard}
            className="bg-yellow-400 text-black px-4 py-2 hover:bg-yellow-500 transition duration-200"
          >
            Copy
          </button>
        </div>

        {/* Strength Indicator */}
        <div className="mb-6 text-center">
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
              strength === "Weak"
                ? "bg-gray-300 text-black"
                : strength === "Medium"
                ? "bg-gray-500 text-white"
                : "bg-yellow-400 text-black"
            }`}
          >
            Strength: {strength}
          </span>
        </div>

        {/* Options */}
        <div className="space-y-4">
          {/* Length Slider */}
          <div className="flex items-center justify-between">
            <label className="text-black font-medium">
              Length: <span className="font-bold text-yellow-400">{length}</span>
            </label>
            <input
              type="range"
              min={6}
              max={32}
              value={length}
              className="cursor-pointer w-1/2 accent-yellow-400"
              onChange={(e) => setLength(e.target.value)}
            />
          </div>

          {/* Numbers Option */}
          <div className="flex items-center justify-between">
            <label htmlFor="numberInput" className="text-black font-medium">
              Include Numbers
            </label>
            <input
              type="checkbox"
              id="numberInput"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
              className="w-5 h-5 accent-yellow-400"
            />
          </div>

          {/* Special Characters Option */}
          <div className="flex items-center justify-between">
            <label
              htmlFor="CharacterInput"
              className="text-black font-medium"
            >
              Include Special Characters
            </label>
            <input
              type="checkbox"
              id="CharacterInput"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
              className="w-5 h-5 accent-yellow-400"
            />
          </div>
        </div>

        {/* Generate Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={passwordGenerator}
            className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-800 transition duration-200"
          >
            Generate Password
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

