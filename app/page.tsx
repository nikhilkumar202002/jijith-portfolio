import Hero from './component/sections/home/Hero'
import About from './component/sections/home/About'
import Services from './component/sections/home/Services'
import Experience from './component/sections/home/Experience'

const page = () => {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Experience />
    </main>
  )
}

export default page
