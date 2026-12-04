import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const trainings = [
  {
    title: "Advanced Java Training",
    org: "Naresh IT Technologies, Hyderabad",
    date: "March 2024 – May 2024",
    desc: "Completed Advanced Java training covering JDBC, Servlets, JSP and backend development concepts.",
    highlight: true,
  },
  {
    title: "DSA Summer Training Program",
    org: "W3Grads (Angaar Batch)",
    date: "June 2025 – July 2025",
    desc: "Completed training in Data Structures and Algorithms using Java and C++.",
  },
]

function Training() {
  const trainingRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        ".training-card",
        { opacity: 0, x: -35 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.15,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: trainingRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )
    }, trainingRef)
    return () => context.revert()
  }, [])

  return (
    <section
      id="training"
      ref={trainingRef}
      aria-labelledby="training-heading"
      className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 sm:px-6"
    >
      <div aria-hidden="true" className="absolute left-10 top-20 h-[500px] w-[500px] rounded-full bg-purple-500/15 blur-3xl" />
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <h2 id="training-heading" className="mb-10 text-center text-3xl font-bold sm:mb-12 sm:text-4xl md:text-5xl">
          My <span className="text-indigo-400">Training</span>
        </h2>

        <div className="relative space-y-8 border-l border-indigo-400/30 pl-6 sm:space-y-10 sm:pl-8">
          {trainings.map((item) => (
            <article
              key={item.title}
              className={`training-card relative rounded-xl border p-5 shadow-lg backdrop-blur-xl sm:p-6 ${
                item.highlight
                  ? "border-indigo-400/40 bg-indigo-500/10 shadow-[0_0_25px_rgba(99,102,241,0.2)]"
                  : "border-indigo-400/20 bg-white/10"
              }`}
            >
              <div aria-hidden="true" className="absolute -left-[2.05rem] top-6 h-4 w-4 rounded-full border-2 border-[#0f172a] bg-indigo-400 sm:-left-[2.55rem]" />
              <h3 className="mb-2 text-lg font-semibold sm:text-xl">{item.title}</h3>
              <p className="mb-1 text-sm text-indigo-300">{item.org}</p>
              <p className="mb-2 text-xs text-gray-500">{item.date}</p>
              <p className="text-sm leading-relaxed text-gray-400">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Training
