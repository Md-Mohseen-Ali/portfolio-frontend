import { motion as Motion, useMotionValue, useTransform } from "framer-motion"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

function About() {
  const aboutRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useTransform(mouseY, [-100, 100], [7, -7])
  const rotateY = useTransform(mouseX, [-100, 100], [-7, 7])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        ".about-item",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )
    }, aboutRef)

    return () => context.revert()
  }, [])

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(event.clientX - rect.left - rect.width / 2)
    mouseY.set(event.clientY - rect.top - rect.height / 2)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="about"
      ref={aboutRef}
      aria-labelledby="about-heading"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24 sm:px-6"
    >
      <Motion.div
        aria-hidden="true"
        animate={{ x: [0, 70, -70, 0], y: [0, -35, 35, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute h-[500px] w-[500px] rounded-full bg-indigo-500/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col justify-center">
          <h2 id="about-heading" className="about-item mb-6 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            About <span className="text-indigo-400">Me</span>
          </h2>
          <div className="about-item mb-6 h-1 w-16 rounded bg-indigo-400" />
          <p className="about-item mb-4 leading-relaxed text-gray-300">
            My journey into technology began with a Diploma in Computer Engineering,
            where I built a foundation in programming and problem-solving.
          </p>
          <p className="about-item mb-4 leading-relaxed text-gray-400">
            As I explored different technologies, Java stood out and led me toward
            backend development.
          </p>
          <p className="about-item mb-4 leading-relaxed text-gray-400">
            I am pursuing my B.Tech in Computer Science and Engineering and focusing
            on building applications with Java, Spring Boot and relational databases.
          </p>
          <p className="about-item leading-relaxed text-gray-400">
            I use personal and academic projects to practise application design,
            database integration and problem-solving.
          </p>
        </div>

        <div className="flex items-center justify-center">
          <Motion.div
            className="about-item relative"
            style={{ rotateX, rotateY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileHover={{ scale: 1.03 }}
          >
            <img
              src="/your-image.jpeg"
              alt="Portrait of Mohseen Ali"
              loading="lazy"
              className="h-[360px] w-72 rounded-2xl border border-indigo-400/20 object-cover shadow-[0_20px_60px_rgba(0,0,0,0.6)] sm:h-[420px] sm:w-80"
            />
            <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-2xl bg-indigo-500/15 blur-3xl" />
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-indigo-400/40 bg-[#0f172a]/90 px-4 py-2 text-sm backdrop-blur-md">
              Java Backend Developer
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
