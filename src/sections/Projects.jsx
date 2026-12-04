import { useEffect, useRef, useState } from "react"
import { motion as Motion } from "framer-motion"

const projects = [
  {
    number: "01",
    category: "Full-stack commerce",
    title: "ShopSphere AI",
    desc: "A full-stack e-commerce application where customers can register, explore and search products, manage carts and wishlists, place orders, and track order status. A separate admin workspace supports product, category, customer, and order management.",
    tech: ["Java 17", "Spring Boot", "React", "Oracle", "Hibernate / JPA", "JWT", "REST APIs"],
    details: "The React frontend communicates with a Java 17 Spring Boot REST API. The backend follows a layered controller–service–repository design and uses Spring Security with JWT authentication and role-based authorization. Core workflows include customer registration and login, product and category management, product search, cart quantity and stock validation, wishlists, order creation, order history, and order tracking. Administrative APIs support managing customers, products, categories, and orders.",
    frontend: "https://github.com/Md-Mohseen-Ali/ShopSphere-Frontend",
    backend: "https://github.com/Md-Mohseen-Ali/ShopSphere-Backend",
    featured: true,
  },
  {
    number: "02",
    category: "Education operations",
    title: "Northstar School Management",
    desc: "A full-stack school operations system with dedicated workspaces for administrators, teachers, guardians, and students. It brings academic setup, enrollment, attendance, examinations, report cards, and fee tracking into one role-based platform.",
    tech: ["Java 17", "Spring Boot", "React / Vite", "PostgreSQL", "Spring Security / JWT", "JPA / Hibernate", "Flyway"],
    details: "Built as a Spring Boot modular monolith with a React/Vite frontend and PostgreSQL persistence managed through Flyway migrations. JWT authentication, BCrypt password hashing, and server-side role and ownership checks protect each workflow. Administrators manage classes, sections, subjects, student enrollment, teacher assignments, and guardian relationships. Teachers work with assigned sections and examinations, while guardians and students access relevant attendance history, invoices, and published results. Fee payment entries are simulated records; the application is not connected to a live payment gateway.",
    live: "https://algions-school-management.vercel.app",
    api: "https://school-management-system-z7gg.onrender.com",
    github: "https://github.com/Md-Mohseen-Ali/school-management-system",
    featured: true,
  },
  {
    number: "03",
    category: "Java web application",
    title: "Employee Management System",
    desc: "A Java web application for administrator login and employee record management. It supports the core employee workflows of adding records, viewing the employee list, editing details, and deleting records.",
    tech: ["Java", "Servlets", "JSP", "JDBC", "Oracle", "Tomcat"],
    details: "The application separates web request handling into Java Servlets, database operations into DAO classes, and page rendering into JSP views. JDBC connects the application to Oracle Database, while Apache Tomcat provides the Servlet runtime. The project demonstrates a traditional Java web application architecture and CRUD operations without relying on Spring Boot.",
    github: "https://github.com/Md-Mohseen-Ali/Employee-Management-System-",
  },
  {
    number: "04",
    category: "Java web application",
    title: "Library Management System",
    desc: "A lightweight Java web application for maintaining a library's book catalogue. Users can add books, browse saved records, search for a book by its code, and remove entries through the web interface.",
    tech: ["Java", "Servlets", "JSP", "JDBC", "Oracle", "Tomcat"],
    details: "Servlets process incoming requests, DAO classes execute database operations through JDBC, and JSP pages render the application views. Oracle Database is used for persistent book records, with the application deployed to a compatible Servlet container. Its documented scope is catalogue maintenance; it does not currently include a book issue/return or circulation workflow.",
    github: "https://github.com/Md-Mohseen-Ali/Library-management-system",
  },
]

function Projects() {
  const sectionRef = useRef(null)
  const dialogRef = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (!selectedProject) return undefined
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    dialogRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null)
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
  }, [selectedProject])

  return (
    <section id="projects" ref={sectionRef} aria-labelledby="projects-heading" className="relative flex min-h-screen items-center bg-[#f4f1e9] px-5 py-24 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <Motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.55, ease: "easeOut" }} className="mb-12 flex flex-col justify-between gap-4 border-b border-[#dfe0d6] pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a765e]">Selected work</p>
            <h2 id="projects-heading" className="text-3xl font-semibold tracking-tight text-[#263129] sm:text-4xl md:text-5xl">Projects<span className="text-[#657653]">.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#737b71]">A mix of backend-focused builds and full-stack applications, with the source code available to explore.</p>
        </Motion.div>
        <div className="grid items-stretch gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Motion.article key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.5, delay: index * 0.07, ease: "easeOut" }} whileHover={{ y: -5, transition: { duration: 0.2 } }} className={"project-card flex h-full flex-col rounded-xl border bg-[#fffdf8] p-6 shadow-[0_12px_38px_rgba(38,49,41,0.045)] transition-shadow hover:shadow-[0_18px_45px_rgba(38,49,41,0.09)] sm:p-7 " + (project.featured ? "border-[#cbd3c3]" : "border-[#e0e1d8]")}>
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a765e]">{project.number} / {project.category}</span>
                {project.live && <span className="inline-flex items-center gap-2 rounded-full bg-[#edf0e8] px-3 py-1 text-[11px] font-medium text-[#526346]"><span className="h-1.5 w-1.5 rounded-full bg-[#7b9168]" />Live</span>}
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#2b352d]">{project.title}</h3>
              <p className="mt-3 flex-grow text-sm leading-7 text-[#687168]">{project.desc}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map(technology => <span key={technology} className="rounded-md bg-[#f0f0e9] px-2.5 py-1.5 text-[11px] font-medium text-[#626d5b]">{technology}</span>)}
              </div>
              <div className="mt-7 flex flex-wrap gap-2 border-t border-[#ecece4] pt-5">
                <button type="button" onClick={() => setSelectedProject(project)} aria-haspopup="dialog" className="rounded-md bg-[#657653] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#4f6043]">Details</button>
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="rounded-md border border-[#cbd1c4] px-4 py-2.5 text-xs font-semibold text-[#46553f] transition hover:bg-[#edf0e8]">Live demo ↗</a>}
                {project.frontend && <a href={project.frontend} target="_blank" rel="noopener noreferrer" className="rounded-md border border-[#cbd1c4] px-4 py-2.5 text-xs font-semibold text-[#46553f] transition hover:bg-[#edf0e8]">Frontend code ↗</a>}
                {project.backend && <a href={project.backend} target="_blank" rel="noopener noreferrer" className="rounded-md border border-[#cbd1c4] px-4 py-2.5 text-xs font-semibold text-[#46553f] transition hover:bg-[#edf0e8]">Backend code ↗</a>}
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="rounded-md border border-[#cbd1c4] px-4 py-2.5 text-xs font-semibold text-[#46553f] transition hover:bg-[#edf0e8]">Source code ↗</a>}
              </div>
            </Motion.article>
          ))}
        </div>
      </div>
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#202720]/75 p-4" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedProject(null) }}>
          <Motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" tabIndex={-1} initial={{ opacity: 0, y: 12, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.2 }} className="relative w-full max-w-xl rounded-xl border border-[#dfe1d7] bg-[#fffdf8] p-6 shadow-2xl outline-none sm:p-8">
            <button type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details" className="absolute right-4 top-4 rounded-md px-3 py-1 text-2xl text-[#687168] transition hover:bg-[#eceee6] hover:text-[#263129]">×</button>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a765e]">{selectedProject.number} / {selectedProject.category}</p>
            <h2 id="project-dialog-title" className="mb-4 pr-10 text-2xl font-semibold tracking-tight text-[#263129] sm:text-3xl">{selectedProject.title}</h2>
            <p className="mb-4 leading-7 text-[#626d64]">{selectedProject.desc}</p>
            <p className="mb-6 text-sm leading-7 text-[#737b71]">{selectedProject.details}</p>
            <div className="flex flex-wrap gap-2">
              {selectedProject.live && <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="rounded-md bg-[#657653] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#4f6043]">Live demo ↗</a>}
              {selectedProject.frontend && <a href={selectedProject.frontend} target="_blank" rel="noopener noreferrer" className="rounded-md border border-[#cbd1c4] px-4 py-2.5 text-xs font-semibold text-[#46553f] hover:bg-[#edf0e8]">Frontend repository ↗</a>}
              {selectedProject.backend && <a href={selectedProject.backend} target="_blank" rel="noopener noreferrer" className="rounded-md border border-[#cbd1c4] px-4 py-2.5 text-xs font-semibold text-[#46553f] hover:bg-[#edf0e8]">Backend repository ↗</a>}
              {selectedProject.github && <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="rounded-md border border-[#cbd1c4] px-4 py-2.5 text-xs font-semibold text-[#46553f] hover:bg-[#edf0e8]">Source repository ↗</a>}
              {selectedProject.api && <a href={selectedProject.api} target="_blank" rel="noopener noreferrer" className="rounded-md border border-[#cbd1c4] px-4 py-2.5 text-xs font-semibold text-[#46553f] hover:bg-[#edf0e8]">Backend API ↗</a>}
            </div>
          </Motion.div>
        </div>
      )}
    </section>
  )
}

export default Projects
