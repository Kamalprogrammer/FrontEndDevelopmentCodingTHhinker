// // import { use, useState } from "react"
// // import { InputBox } from "./components"
// // import useCurrencyInfo from "./hooks/useCurrencyInfo"
// // function App() {
// //   const [amount, setAmount] = useState(0)
// //   const [from, setFrom] = useState("usd")
// //   const [to, setTo] = useState("inr")
// //   const [convertedAmount, setConvertedAmount] = useState(0)
// //   const currencyInfo = useCurrencyInfo(from)

// //   const options = Object.keys(currencyInfo)

// //   const swap = () => {
// //     setFrom(to)
// //     setTo(from)
// //     // swapping values 
// //     setConvertedAmount(amount)
// //     setAmount(convertedAmount)
// //   }

// //   const convert = () => {
// //     setConvertedAmount(amount * currencyInfo[to])
// //   }



// //   return (
// //     <div
// //       className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
// //       style={{
// //         backgroundImage: `url('${`https://images.pexels.com/photos/18107024/pexels-photo-18107024.jpeg`}')`,
// //       }}
// //     >
// //       <div className="w-full">
// //         <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
// //           <form
// //             onSubmit={(e) => {
// //               e.preventDefault();
// //               convert()

// //             }}
// //           >
// //             <div className="w-full mb-1">
// //               <InputBox
// //                 label="From"
// //                 amount={amount}
// //                 currencyOption={options}
// //                 onCurrencyChange={(currency)=>setAmount(amount)}
// //                 selectCurrency={from}
// //                 onAmountChange={(amount)=>setAmount(amount)}
// //               />
// //             </div>
// //             <div className="relative w-full h-0.5">
// //               <button
// //                 type="button"
// //                 className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
// //               onClick={swap}
// //               >
// //                 swap
// //               </button>
// //             </div>
// //             <div className="w-full mt-1 mb-4">
// //               <InputBox
// //                 label="To"

// //                 amount={convertedAmount}
// //                 currencyOption={options}
// //                 onCurrencyChange={(currency)=>{setTo(currency)}}
// //                 selectCurrency={from}
// //                 amountDisable

// //               />
// //             </div>
// //             <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
// //               Convert {from.toUpperCase()} to {to.toUpperCase()}
// //             </button>
// //           </form>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default App


// import { use, useState } from "react"
// import { InputBox } from "./components"
// import useCurrencyInfo from "./hooks/useCurrencyInfo"

// function App() {
//   const [amount, setAmount] = useState(0)
//   const [from, setFrom] = useState("usd")
//   const [to, setTo] = useState("inr")
//   const [convertedAmount, setConvertedAmount] = useState(0)
//   const [darkMode, setDarkMode] = useState(true) // 🌙 toggle state

//   const currencyInfo = useCurrencyInfo(from)
//   const options = Object.keys(currencyInfo)

//   const swap = () => {
//     setFrom(to)
//     setTo(from)
//     setConvertedAmount(amount)
//     setAmount(convertedAmount)
//   }

//   const convert = () => {
//     setConvertedAmount(amount * currencyInfo[to])
//   }

//   return (
//     <div
//       className={`w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat transition-colors duration-500 ${darkMode ? "bg-dark text-white" : "bg-light text-black"
//         }`}
//       style={{
//         backgroundImage: `url('https://images.pexels.com/photos/18107024/pexels-photo-18107024.jpeg')`,
//       }}
//     >
//       {/* 🌗 Theme Toggle */}
//       <button
//         onClick={() => setDarkMode(!darkMode)}
//         className="absolute top-5 right-5 px-3 py-2 rounded-lg font-medium shadow-md 
//           bg-blue-700 text-white hover:bg-blue-800 transition"
//       >
//         {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
//       </button>

//       <div className="w-full">
//         <div
//           className={`w-full max-w-md mx-auto border rounded-lg p-5 backdrop-blur-md shadow-lg transition-all duration-500 ${darkMode
//               ? "bg-[#0a192f]/90 border-blue-800"
//               : "bg-white/80 border-gray-300"
//             }`}
//         >
//           <form
//             onSubmit={(e) => {
//               e.preventDefault()
//               convert()
//             }}
//           >
//             {/* From */}
//             <div className="w-full mb-2">
//               <InputBox
//                 label="From"
//                 amount={amount}
//                 currencyOption={options}
//                 onCurrencyChange={(currency) => setAmount(amount)}
//                 selectCurrency={from}
//                 onAmountChange={(amount) => setAmount(amount)}
//               />
//             </div>

//             {/* Swap Button */}
//             <div className="relative w-full h-0.5">
//               <button
//                 type="button"
//                 className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 
//                   border-2 rounded-md px-3 py-1 font-semibold shadow-md transition 
//                   ${darkMode
//                     ? "bg-blue-700 border-blue-400 text-white hover:bg-blue-800"
//                     : "bg-blue-600 border-white text-white hover:bg-blue-700"
//                   }`}
//                 onClick={swap}
//               >
//                 ⇅ Swap
//               </button>
//             </div>

//             {/* To */}
//             <div className="w-full mt-3 mb-5">
//               <InputBox
//                 // label="To"
//                 // amount={convertedAmount}
//                 // currencyOption={options}
//                 // onCurrencyChange={(currency) => {
//                 //   setTo(currency)
//                 // }}
//                 // selectCurrency={to}
//                 // amountDisable
//                 label="To"
//                 amount={convertedAmount}
//                 currencyOption={options}
//                 onCurrencyChange={(currency) => setTo(currency)}
//                 selectCurrency={to}   // ✅ now it will reflect properly
//                 amountDisable
//               />
//             </div>

//             {/* Convert Button */}
//             <button
//               type="submit"
//               className={`w-full px-4 py-3 rounded-lg font-bold shadow-md transition ${darkMode
//                   ? "bg-blue-700 hover:bg-blue-800 text-white"
//                   : "bg-blue-600 hover:bg-blue-700 text-white"
//                 }`}
//             >
//               Convert {from.toUpperCase()} → {to.toUpperCase()}
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default App




// scrole baar ui 
import { use, useState } from "react"
import { InputBox } from "./components"
import useCurrencyInfo from "./hooks/useCurrencyInfo"
import "./index.css" // 👈 make sure CSS is imported

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)
  const [darkMode, setDarkMode] = useState(true)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }

  return (
    <div
      className={`w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat transition-colors duration-500 ${
        darkMode ? "bg-dark text-white" : "bg-light text-gray-900"
      }`}
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/18107024/pexels-photo-18107024.jpeg')`,
      }}
    >
      {/* 🌗 Theme Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-5 right-5 px-3 py-2 rounded-lg font-medium shadow-md 
          bg-blue-700 text-white hover:bg-blue-800 transition"
      >
        {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>

      <div className="w-full">
        <div
          className={`w-full max-w-md mx-auto border rounded-lg p-5 backdrop-blur-md shadow-lg transition-all duration-500 ${
            darkMode
              ? "bg-[#0a192f]/90 border-blue-800"
              : "bg-white/80 border-gray-300"
          }`}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault()
              convert()
            }}
          >
            {/* From */}
            <div className="w-full mb-2">
              <InputBox
                label="From"
                amount={amount}
                currencyOption={options}
                onCurrencyChange={(currency) => setFrom(currency)} 
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)}
              />
            </div>

            {/* Swap Button */}
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 
                  border-2 rounded-md px-3 py-1 font-semibold shadow-md transition 
                  ${
                    darkMode
                      ? "bg-blue-700 border-blue-400 text-white hover:bg-blue-800"
                      : "bg-blue-600 border-white text-white hover:bg-blue-700"
                  }`}
                onClick={swap}
              >
                ⇅ Swap
              </button>
            </div>

            {/* To */}
            <div className="w-full mt-3 mb-5">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOption={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to} 
                amountDisable
              />
            </div>

            {/* Convert Button */}
            <button
              type="submit"
              className={`w-full px-4 py-3 rounded-lg font-bold shadow-md transition ${
                darkMode
                  ? "bg-blue-700 hover:bg-blue-800 text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              Convert {from.toUpperCase()} → {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default App
