import { useRef, useState } from 'react'
import './style.css'

function VideoPlayer({ youtubeId }) {
  const [muted, setMuted] = useState(true)
  const iframeRef = useRef(null)

  const toggleSound = () => {
    const next = !muted
    setMuted(next)
    const win = iframeRef.current && iframeRef.current.contentWindow
    if (win) {
      win.postMessage(
        JSON.stringify({
          event: 'command',
          func: next ? 'mute' : 'unMute',
          args: [],
        }),
        '*'
      )
    }
  }

  const src =
    `https://www.youtube.com/embed/${youtubeId}` +
    `?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&enablejsapi=1`

  return (
    <div className="video-player">
      <div className="video-player__ratio">
        <iframe
          ref={iframeRef}
          src={src}
          title="Vídeo de boas-vindas"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
      <button className="video-player__sound" onClick={toggleSound} type="button">
        {muted ? '🔇 Ativar som' : '🔊 Silenciar'}
      </button>
    </div>
  )
}

export default VideoPlayer

