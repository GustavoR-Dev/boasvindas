import './style.css'
import VideoPlayer from '../VideoPlayer'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__shard" aria-hidden="true" />
      <div className="hero__stripes" aria-hidden="true" />

      <h1 className="hero__headline hero__headline--sub">SEJA</h1>
      <h1 className="hero__headline">BEM VINDO</h1>

      <p className="hero__text">
        Assista ao vídeo abaixo e depois deixe seus
        dados para que a nossa equipe de Boas Vindas entre em contato com você.
      </p>

      <VideoPlayer youtubeId="ZDGkpjFvUnM" />
    </section>
  )
}

export default Hero

