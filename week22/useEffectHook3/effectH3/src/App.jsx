// import "./styles.css";
import { useState } from "react";
import Timer from "./components/Timer";


export default function App() {
  const [showtimer, setShowtimer] = useState(false);
  return (
    <div className="App">
      {showtimer && <Timer />}
      <button onClick={() => setShowtimer(!showtimer)}>
        {showtimer ? "Hide Timer" : "show timer"}
      </button>
    </div>
  );
}