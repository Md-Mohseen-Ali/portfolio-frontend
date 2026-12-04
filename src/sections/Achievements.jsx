import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const achievements = [
  {
    title: "TRINETRA Hackathon Participation",
    org: "VentureSpace (LPU)",
    date: "Feb 2025",
    desc: "Participated in a 20-hour hackathon focused on problem-solving and team collaboration.",
    file: "/hackathon.png",
  },
]

function Achievements() {
  const [selected, setSelected] = useState(null)
  const achRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        ".ach-card",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: achRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )
    }, achRef)
    return () => context.revert()
  }, [])

  useEffect(() => {
    if (!selected) return undefined
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    dialogRef.current?.querySelector("button")?.focus()
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelected(null)
        return
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll('button:not([disabled]), a[href]'))
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [selected])

  return (
    <section
      id="achievements"
      ref={achRef}
      aria-labelledby="achievements-heading"
      className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 sm:px-6"
    >
      <div aria-hidden="true" className="absolute left-10 top-20 h-[500px] w-[500px] rounded-full bg-purple-500/15 blur-3xl" />
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <h2 id="achievements-heading" className="mb-10 text-center text-3xl font-bold sm:mb-12 sm:text-4xl md:text-5xl">
          My <span className="text-indigo-400">Achievements</span>
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((item) => (
            <article
              key={item.title}
              className="ach-card flex h-full flex-col rounded-2xl border border-indigo-400/20 bg-white/10 p-6 shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-1"
            >
              <div className="flex-grow space-y-2">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-sm text-indigo-300">{item.org}</p>
                <p className="text-xs text-gray-500">{item.date}</p>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(item)}
                aria-haspopup="dialog"
                className="mt-5 rounded-lg bg-indigo-500 px-4 py-2 transition hover:bg-indigo-600"
              >
                View Proof
              </button>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null)
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-dialog-title"
            tabIndex={-1}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center rounded-xl bg-[#0f172a]/95 p-4 outline-none sm:p-6"
          >
            <div className="mb-3 flex w-full items-center justify-between gap-4">
              <h3 id="achievement-dialog-title" className="font-semibold text-white">
                {selected.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close achievement image"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-xl text-white hover:bg-indigo-500"
              >
                ×
              </button>
            </div>
            <img
              src={selected.file}
              alt={`${selected.title} proof`}
              className="max-h-[78vh] max-w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  )
}

export default Achievements
