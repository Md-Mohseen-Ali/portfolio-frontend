import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const certifications = [
  {
    title: "Java Full Stack Internship",
    org: "Briztech Infosystems Pvt. Ltd",
    date: "Oct 2023 – Nov 2023",
    desc: "Completed a Java Full Stack internship with hands-on development.",
    file: "/briztech.png",
    highlight: true,
  },
  {
    title: "Advanced Java Certificate",
    org: "Naresh IT Technologies",
    date: "Mar 2024 – May 2024",
    desc: "Covered JDBC, Servlets, JSP and backend development concepts.",
    file: "/advance-java.png",
  },
  {
    title: "DSA Summer Training",
    org: "W3Grads (Angaar Batch)",
    date: "Jun 2025 – Jul 2025",
    desc: "Focused on data structures and problem-solving.",
    file: "/dsa-cert.png",
  },
  {
    title: "MySQL Bootcamp",
    org: "Udemy (Colt Steele)",
    date: "Sept 2024",
    desc: "Completed SQL training.",
    file: "/udemy.png",
  },
]

function Certifications() {
  const [selected, setSelected] = useState(null)
  const certRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        ".cert-card",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: certRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )
    }, certRef)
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
      id="certifications"
      ref={certRef}
      aria-labelledby="certifications-heading"
      className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 sm:px-6"
    >
      <div aria-hidden="true" className="absolute right-10 top-20 h-[500px] w-[500px] rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <h2 id="certifications-heading" className="mb-10 text-center text-3xl font-bold sm:mb-12 sm:text-4xl md:text-5xl">
          My <span className="text-indigo-400">Certifications</span>
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((cert) => (
            <article
              key={cert.title}
              className={`cert-card flex h-full flex-col rounded-2xl border p-6 shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-1 ${
                cert.highlight
                  ? "border-indigo-400/40 bg-indigo-500/10 shadow-[0_0_30px_rgba(99,102,241,0.2)]"
                  : "border-indigo-400/20 bg-white/10 hover:border-indigo-400/40"
              }`}
            >
              <div className="flex-grow space-y-2">
                <h3 className="text-xl font-semibold">{cert.title}</h3>
                <p className="text-sm text-indigo-300">{cert.org}</p>
                <p className="text-xs text-gray-500">{cert.date}</p>
                <p className="text-sm leading-relaxed text-gray-400">{cert.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(cert)}
                aria-haspopup="dialog"
                className="mt-5 rounded-lg bg-indigo-500 px-4 py-2 transition hover:bg-indigo-600"
              >
                View Certificate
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
            aria-labelledby="certificate-dialog-title"
            tabIndex={-1}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center rounded-xl bg-[#0f172a]/95 p-4 outline-none sm:p-6"
          >
            <div className="mb-3 flex w-full items-center justify-between gap-4">
              <h3 id="certificate-dialog-title" className="font-semibold text-white">
                {selected.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-xl text-white hover:bg-indigo-500"
              >
                ×
              </button>
            </div>
            <img
              src={selected.file}
              alt={`${selected.title} certificate from ${selected.org}`}
              className="max-h-[78vh] max-w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  )
}

export default Certifications
