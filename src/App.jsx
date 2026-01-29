import { useRef } from "react"

const App = ()=>{
  const video = useRef(null)

  const play = ()=>{
    const player = video.current
    player.play()
  }

  const pause = ()=>{
    const player = video.current
    if(!player.paused)
    {
      player.pause()
    }
  }

  const mute= ()=>{
    const player = video.current
    player.muted = true
  }

  const playAfterSelect = (e)=>{
    const input = e.target
    const file = input.files[0]
    const url = URL.createObjectURL(file)
    const player = video.current
    player.src = url
    player.play()
  }

  return (
    <div>
        <video ref={video} controls src="https://www.w3schools.com/html/mov_bbb.mp4" width="720">
        </video>
        <input type="file" accept=".mp4" onChange={playAfterSelect} />
        <button onClick={play}>Play</button>
        <button onClick={pause}>Pause</button>
        <button onClick={mute}>Mute</button>
    </div>
  )
}

export default App