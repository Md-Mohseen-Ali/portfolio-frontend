import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: "E-Commerce Web Application",
    desc: "Full-stack e-commerce application with product browsing, user login, persistent carts and order placement.",
    tech: "Java 17 · Spring Boot · Spring Data JPA · React · PostgreSQL",
    details:
      "The backend is separated into controllers, services, repositories, entities and DTOs. It includes product, user, cart and order workflows with database persistence through Spring Data JPA.",
    github: "https://github.com/Md-Mohseen-Ali/E-Commerce-Project",
    highlight: true,
  },
  {
    title: "Employee Management System",
    desc: "Java web application for employee records, login and CRUD workflows.",
    tech: "Java · Servlets · JSP · JDBC · Oracle · Apache Tomcat",
    details:
      "The repository contains Servlet controllers, DAO classes, JSP views and a JDBC connection layer for employee record operations. This project is a Servlet/JSP application, not a Spring Boot or React application.",
    github: "https://github.com/Md-Mohseen-Ali/Employee-Management-System-",
  },
  {
    title: "Library Management System",
    desc: "Java web application for maintaining and searching book records.",
    tech: "Java · Servlets · JSP · JDBC · Oracle",
    details:
      "The documented features include adding books, viewing all books, searching by book code and deleting books. The repository uses Java, JDBC and Servlet/JSP components.",
    github: "https://github.com/Md-Mohseen-Ali/Library-management-system",
  },
]

function Projects() {
  const projectRef = useRef(null)
  const dialogRef = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: projectRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )
    }, projectRef)

    return () => context.revert()
  }, [])

  useEffect(() => {
    if (!selectedProject) return undefined

    const previousFocus = document.activeElement
    dialogRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null)
        return
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll('button:not([disabled]), a[href]')
        )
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
      previousFocus?.focus?.()
    }
  }, [selectedProject])

  return (
    <section
      id="projects"
      ref={projectRef}
      aria-labelledby="projects-heading"
      className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 sm:px-6"
    >
      <div aria-hidden="true" className="absolute left-10 top-20 h-[500px] w-[500px] rounded-full bg-indigo-500/15 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <h2 id="projects-heading" className="mb-10 text-center text-3xl font-bold sm:mb-12 sm:text-4xl md:text-5xl">
          My <span className="text-indigo-400">Projects</span>
        </h2>

        <div className="grid items-stretch gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`project-card flex h-full flex-col rounded-2xl border p-6 shadow-lg backdrop-blur-xl transition-all duration-300 ${
                project.highlight
                  ? "border-indigo-400/40 bg-indigo-500/10 shadow-[0_0_35px_rgba(99,102,241,0.2)]"
                  : "border-indigo-400/20 bg-white/10 hover:-translate-y-1 hover:border-indigo-400/40"
              }`}
            >
              <h3 className="mb-3 text-xl font-semibold sm:text-2xl">{project.title}</h3>
              <p className="mb-4 flex-grow leading-relaxed text-gray-300">{project.desc}</p>
              <p className="mb-5 text-sm leading-relaxed text-indigo-300">{project.tech}</p>
              <div className="mt-auto flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-haspopup="dialog"
                  className="rounded-lg bg-indigo-500 px-4 py-2 transition hover:bg-indigo-600"
                >
                  Project Details
                </button>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-indigo-400 px-4 py-2 transition hover:bg-indigo-500/15"
                >
                  Source Code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null)
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            tabIndex={-1}
            className="relative w-full max-w-xl rounded-2xl border border-indigo-400/30 bg-[#0f172a] p-6 shadow-2xl outline-none sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 rounded-lg px-3 py-1 text-2xl text-gray-300 hover:bg-white/10 hover:text-white"
            >
              ×
            </button>
            <h2 id="project-dialog-title" className="mb-4 pr-10 text-2xl font-bold sm:text-3xl">
              {selectedProject.title}
            </h2>
            <p className="mb-4 leading-relaxed text-gray-300">{selectedProject.desc}</p>
            <p className="mb-4 text-sm leading-relaxed text-indigo-300">{selectedProject.tech}</p>
            <p className="mb-6 leading-relaxed text-gray-400">{selectedProject.details}</p>
            <a
              href={selectedProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-lg border border-indigo-400 px-4 py-2 transition hover:bg-indigo-500/15"
            >
              View repository
            </a>
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects
