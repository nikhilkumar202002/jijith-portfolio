import Hero from './component/sections/home/Hero'
import About from './component/sections/home/About'
import Services from './component/sections/home/Services'
import Portfolio from './component/sections/home/Portfolio'
import Experience from './component/sections/home/Experience'
import Tools from './component/sections/home/Tools'
import Process from './component/sections/home/Process'
import Cta from './component/sections/home/Cta'

const page = () => {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Experience />
      <Tools />
      <Process />
      <Cta />
    </main>
  )
}

export default page
