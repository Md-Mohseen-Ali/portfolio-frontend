import { motion as Motion } from "framer-motion"
import { useState } from "react"
import ResumeModal from "../components/ResumeModal"

function Landing() {
  const [openResume, setOpenResume] = useState(false)

  return (
    <>
      <section id="home" aria-labelledby="hero-title" className="relative flex min-h-[94svh] items-center overflow-hidden bg-[#f4f1e9] px-5 pb-16 pt-32 sm:px-6">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[#e2e1d8]" />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[minmax(0,1.25fr)_minmax(260px,.75fr)]">
          <div>
            <Motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#68745b]">
              <span aria-hidden="true" className="h-px w-8 bg-[#ad7654]" />
              Java backend engineering
            </Motion.p>
            <Motion.h1 id="hero-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: "easeOut" }} className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#263129] sm:text-6xl md:text-7xl">
              Hi, I’m Mohseen.
              <span className="mt-2 block font-normal text-[#657653]">I build the logic behind the product.</span>
            </Motion.h1>
            <Motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.55 }} className="mt-7 max-w-2xl text-base leading-8 text-[#626b62] sm:text-lg">
              Aspiring Java Backend Developer focused on Java, Spring Boot, REST APIs and relational databases. I enjoy turning requirements into dependable application workflows.
            </Motion.p>
            <Motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32, duration: 0.5 }} className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-md bg-[#657653] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#4f6043]">Explore projects <span aria-hidden="true">↗</span></a>
              <button type="button" onClick={() => setOpenResume(true)} className="rounded-md border border-[#cbd1c4] bg-[#fffdf8] px-5 py-3 text-sm font-semibold text-[#303b32] transition hover:-translate-y-0.5 hover:border-[#8c9a7d]">View CV</button>
              <a href="/resume.pdf" download="Md_Mohseen_Ali_Resume.pdf" className="rounded-md px-4 py-3 text-sm font-semibold text-[#68745b] transition hover:bg-[#e8eadf]">Download CV ↓</a>
            </Motion.div>
            <Motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.5 }} className="mt-10 text-xs tracking-wide text-[#858b80]">
              B.Tech Computer Science & Engineering · Lovely Professional University
            </Motion.p>
          </div>
          <Motion.aside initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.65, ease: "easeOut" }} className="rounded-xl border border-[#dedfd5] bg-[#fffdf8] p-6 shadow-[0_18px_55px_rgba(38,49,41,0.07)] sm:p-7" aria-label="Current technical focus">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a765e]">Current toolkit</p>
            <div className="mt-6 space-y-5">
              {[
                ["01", "Backend", "Java · Spring Boot · REST APIs"],
                ["02", "Persistence", "Hibernate · JPA · PostgreSQL · Oracle"],
                ["03", "Build & test", "Maven · Git · Postman"],
                ["04", "Frontend", "React · JavaScript"],
              ].map(([number, title, items]) => (
                <div key={number} className="grid grid-cols-[34px_1fr] gap-3 border-b border-[#ecece4] pb-4 last:border-0 last:pb-0">
                  <span className="pt-0.5 font-mono text-xs text-[#a77857]">{number}</span>
                  <div><h2 className="text-sm font-semibold text-[#303b32]">{title}</h2><p className="mt-1 text-sm leading-6 text-[#737b71]">{items}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-7 flex items-center gap-2 border-t border-[#ecece4] pt-5 text-xs text-[#7d847a]">
              <span className="h-2 w-2 rounded-full bg-[#82916f]" />
              Building and improving full-stack projects
            </div>
          </Motion.aside>
        </div>
      </section>
      <ResumeModal isOpen={openResume} onClose={() => setOpenResume(false)} />
    </>
  )
}

export default Landing
