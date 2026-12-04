import { motion as Motion, useMotionValue, useTransform } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import ResumeModal from "../components/ResumeModal"

function Landing() {
  const [openResume, setOpenResume] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined
    }

    const context = gsap.context(() => {
      gsap.from(".hero-title", {
        y: 55,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })
      gsap.from(".hero-actions", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.35,
        ease: "power2.out",
      })
    }, heroRef)

    return () => context.revert()
  }, [])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const glowX = useTransform(mouseX, [-300, 300], [-100, 100])
  const glowY = useTransform(mouseY, [-300, 300], [-100, 100])

  function handleMouseMove(event) {
    mouseX.set(event.clientX - window.innerWidth / 2)
    mouseY.set(event.clientY - window.innerHeight / 2)
  }

  return (
    <>
      <section
        ref={heroRef}
        id="home"
        aria-labelledby="hero-title"
        onMouseMove={handleMouseMove}
        className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-12 pt-28 sm:px-6"
      >
        <Motion.div
          aria-hidden="true"
          style={{ x: glowX, y: glowY }}
          className="absolute h-[min(80vw,600px)] w-[min(80vw,600px)] rounded-full bg-indigo-500/20 blur-3xl"
        />
        <Motion.div
          aria-hidden="true"
          animate={{ y: [0, -16, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-5 top-24 h-64 w-64 rounded-full bg-purple-500/10 blur-2xl sm:left-20 sm:top-20 sm:h-[400px] sm:w-[400px]"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 id="hero-title" className="hero-title text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Hi, I'm Mohseen
          </h1>

          <Motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mt-4 text-xl text-gray-300 sm:text-2xl"
          >
            Aspiring Java Backend Developer
          </Motion.h2>

          <Motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base"
          >
            I build Java applications and explore backend engineering through
            Spring Boot, REST APIs and relational databases.
          </Motion.p>

          <div className="hero-actions mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-indigo-500 px-5 py-3 shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-600 sm:px-6"
            >
              View Projects
            </a>
            <button
              type="button"
              onClick={() => setOpenResume(true)}
              className="rounded-lg border border-indigo-400 px-5 py-3 transition hover:bg-indigo-500/20 sm:px-6"
            >
              View CV
            </button>
            <a
              href="/resume.pdf"
              download="Md_Mohseen_Ali_Resume.pdf"
              className="rounded-lg border border-gray-500 px-5 py-3 transition hover:bg-gray-700 sm:px-6"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>

      <ResumeModal
        isOpen={openResume}
        onClose={() => setOpenResume(false)}
      />
    </>
  )
}

export default Landing
