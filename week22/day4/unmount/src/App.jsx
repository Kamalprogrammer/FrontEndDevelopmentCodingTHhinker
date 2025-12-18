import { useState } from 'react'
// import './App.css'
import Timer from './components/Timer'
import { Ref } from './components/Ref'
import Video from './components/Video'
// import Input from './components/Input'
// import TimerWithref from './components/TimerWithRef'

function App() {

    const [toggle, setToggle] = useState(false)

    return (
        <div>
            {toggle && <Timer/>}
    <button onClick={()=>setToggle(!toggle)}>
    {toggle?"hide timer": "show timer"}
    </button>
            {/* <Timer/> */}


            <Ref/>

            <Video/>

            {/* <Input/> */}
            {/* <TimerWithref /> */}

        </div>
    )
}

export default App
