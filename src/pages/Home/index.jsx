import './style.css'
import Hero from '../../components/Hero'
import WelcomeForm from '../../components/WelcomeForm'

function Home() {
  return (
    <div className="home">
      <Hero />
      <div className="home__divider" aria-hidden="true" />
      <WelcomeForm />
      <footer className="home__footer">Ministério Boas Vindas · Impacto da Presença</footer>
    </div>
  )
}

export default Home

