import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import './App.css'

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Skills />
      </main>
    </>
  )
}

export default App