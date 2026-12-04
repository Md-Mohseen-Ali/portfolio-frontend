import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const skills = [
  "Java",
  "Spring Boot",
  "REST APIs",
  "Hibernate / JPA",
  "JDBC",
  "Servlets / JSP",
  "PostgreSQL",
  "Oracle Database",
  "MySQL",
  "React",
  "JavaScript",
  "Git / GitHub",
  "Maven",
  "Postman",
  "Apache Tomcat",
]

function Skills() {
  const skillsRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        ".skill-card",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: skillsRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )
    }, skillsRef)

    return () => context.revert()
  }, [])

  return (
    <section
      id="skills"
      ref={skillsRef}
      aria-labelledby="skills-heading"
      className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 sm:px-6"
    >
      <div aria-hidden="true" className="absolute right-10 top-20 h-[500px] w-[500px] rounded-full bg-purple-500/15 blur-3xl" />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <h2 id="skills-heading" className="mb-10 text-center text-3xl font-bold sm:mb-12 sm:text-4xl md:text-5xl">
          My <span className="text-indigo-400">Skills</span>
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="skill-card rounded-xl border border-indigo-400/20 bg-white/10 p-4 text-center text-sm font-medium shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:bg-indigo-500/10 sm:p-6 sm:text-base"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
