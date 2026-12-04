import { useEffect, useRef } from "react"
import { motion as Motion } from "framer-motion"
import { FiCode, FiDatabase, FiGitBranch, FiMonitor } from "react-icons/fi"

const skillGroups = [
  {
    title: "Backend development",
    note: "Application logic and APIs",
    Icon: FiCode,
    skills: ["Java", "Spring Boot", "REST APIs", "Hibernate / JPA", "JDBC", "Servlets / JSP"],
  },
  {
    title: "Databases",
    note: "Relational data and persistence",
    Icon: FiDatabase,
    skills: ["PostgreSQL", "Oracle Database", "MySQL"],
  },
  {
    title: "Frontend",
    note: "User-facing application layers",
    Icon: FiMonitor,
    skills: ["React", "JavaScript"],
  },
  {
    title: "Tools & workflow",
    note: "Build, test and version control",
    Icon: FiGitBranch,
    skills: ["Git / GitHub", "Maven", "Postman", "Apache Tomcat"],
  },
]

function Skills() {
  const skillsRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined
    const context = Motion
    return () => context
  }, [])

  return (
    <section id="skills" ref={skillsRef} aria-labelledby="skills-heading" className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="mb-12 border-b border-[#dfe0d6] pb-7"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#826d53]">Technical toolkit</p>
          <h2 id="skills-heading" className="text-3xl font-bold tracking-tight text-[#263129] sm:text-4xl md:text-5xl">
            Skills<span className="text-[#657653]">.</span>
          </h2>
        </Motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map(({ title, note, Icon, skills }, index) => (
            <Motion.article
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-xl border border-[#dedfd5] bg-[#fffdf8] p-6 shadow-[0_12px_36px_rgba(38,49,41,0.04)] sm:p-7"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf0e8] text-[#657653]">
                  <Icon size={21} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#303b32]">{title}</h3>
                  <p className="mt-1 text-sm font-medium text-[#69746a]">{note}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span key={skill} className="rounded-md border border-[#e1e4dc] bg-[#f5f5ef] px-3 py-2 text-sm font-semibold text-[#4d5a4e]">
                    {skill}
                  </span>
                ))}
              </div>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
