import { useRef } from "react";

export default function Video(){
    const ref = useRef(null)
    console.log(ref)


    const handlePlay = ()=>{
        ref.current.play();
    }

    const handlePause= ()=>{
        ref.current.pause();
    }


    return(
        <> 
        <video 
        width={"80%"}
        ref={ref} //ye video ke refrence deta ehi 
        src="https://videos.pexels.com/video-files/5538262/5538262-hd_1920_1080_25fps.mp4"></video>

<hr />
        <button onClick={handlePlay}>Play</button>
        <button onClick={handlePause}>Pause</button>
        </>
    )
}
