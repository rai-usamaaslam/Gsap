import About from './components/About'
import LandingPage from './components/LandingPage'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'


const App = () => {
  return (
    <div className='w-full min-h-screen'>
      <Navbar />
      <LandingPage />
      <Marquee />
      <About/>
    </div>
  )
}

export default App
