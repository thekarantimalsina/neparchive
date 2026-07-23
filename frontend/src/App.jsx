import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './sections/Hero/Hero.jsx'
import './styles/variables.css'
import './styles/reset.css'      // skip if you have your own reset
import './styles/typography.css' // skip if you have your own type styles

function App() {
  return (
    <>
      <Navbar />
      <Hero />
    </>
  )
}

export default App