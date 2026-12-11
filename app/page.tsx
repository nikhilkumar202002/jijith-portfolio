import Hero from './component/sections/home/Hero'
import About from './component/sections/home/About'
import Services from './component/sections/home/Services'
import Experience from './component/sections/home/Experience'
import Tools from './component/sections/home/Tools'
import Process from './component/sections/home/Process'

const page = () => {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Experience />
      <Tools />
      <Process />
    </main>
  )
}

export default page
