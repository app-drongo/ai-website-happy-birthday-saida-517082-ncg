import Hero from '@/components/sections/home/Hero'
import Gallery from '@/components/sections/home/Gallery'
import About from '@/components/sections/home/About'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="gallery">
        <Gallery />
      </section>
      <section id="about">
        <About />
      </section>
    </>
  )
}