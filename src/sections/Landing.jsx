import { motion as Motion } from "framer-motion"
import { useState } from "react"
import { FiCode, FiDatabase, FiGitBranch, FiMonitor, FiPlay } from "react-icons/fi"
import ResumeModal from "../components/ResumeModal"
import IntroductionVideoModal from "../components/IntroductionVideoModal"

const focusAreas = [
  { number: "01", title: "Backend", items: "Java · Spring Boot · REST APIs", Icon: FiCode },
  { number: "02", title: "Persistence", items: "Hibernate · JPA · PostgreSQL · Oracle", Icon: FiDatabase },
  { number: "03", title: "Build & test", items: "Maven · Git · Postman", Icon: FiGitBranch },
  { number: "04", title: "Frontend", items: "React · JavaScript", Icon: FiMonitor },
]

function Landing() {
  const [openResume, setOpenResume] = useState(false)
  const [openIntroduction, setOpenIntroduction] = useState(false)

  return (
    <>
      <section id="home" aria-labelledby="hero-title" className="relative flex min-h-[94svh] items-center overflow-hidden bg-[#f4f1e9] px-5 pb-16 pt-32 sm:px-6">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[#e2e1d8]" />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[minmax(0,1.25fr)_minmax(260px,.75fr)]">
          <div>
            <Motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#68745b]">
              <span aria-hidden="true" className="h-px w-8 bg-[#ad7654]" />
              Java backend engineering
            </Motion.p>
            <Motion.h1 id="hero-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: "easeOut" }} className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-[#263129] sm:text-6xl md:text-7xl">
              Hi, I’m Mohseen.
              <span className="mt-2 block font-semibold text-[#657653]">I build the logic behind the product.</span>
            </Motion.h1>
            <Motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.55 }} className="mt-7 max-w-2xl text-base font-medium leading-8 text-[#59645b] sm:text-lg">
              Aspiring Java Backend Developer focused on Java, Spring Boot, REST APIs and relational databases. I enjoy turning requirements into dependable application workflows.
            </Motion.p>
            <Motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32, duration: 0.5 }} className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-[#657653] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#4f6043]">Explore projects <span aria-hidden="true">↗</span></a>
              <button type="button" onClick={() => setOpenIntroduction(true)} className="inline-flex items-center gap-2 rounded-md border border-[#cbd1c4] bg-[#fffdf8] px-5 py-3 text-sm font-semibold text-[#303b32] transition hover:-translate-y-0.5 hover:border-[#8c9a7d] hover:bg-[#edf0e8]">
                <FiPlay size={15} aria-hidden="true" /> Watch introduction
              </button>
              <button type="button" onClick={() => setOpenResume(true)} className="rounded-md border border-[#cbd1c4] bg-[#fffdf8] px-5 py-3 text-sm font-semibold text-[#303b32] transition hover:-translate-y-0.5 hover:border-[#8c9a7d]">View CV</button>
              <a href="/resume.pdf" download="Md_Mohseen_Ali_Resume.pdf" className="rounded-md px-4 py-3 text-sm font-semibold text-[#596b4b] transition hover:bg-[#e8eadf]">Download CV ↓</a>
            </Motion.div>
            <Motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.5 }} className="mt-10 text-sm font-medium tracking-wide text-[#687268]">
              B.Tech Computer Science & Engineering · Lovely Professional University
            </Motion.p>
          </div>
          <Motion.aside initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.65, ease: "easeOut" }} className="rounded-xl border border-[#dedfd5] bg-[#fffdf8] p-6 shadow-[0_18px_55px_rgba(38,49,41,0.07)] sm:p-7" aria-label="Current technical focus">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#826d53]">Current toolkit</p>
            <div className="mt-6 space-y-5">
              {focusAreas.map((area) => (
                <div key={area.number} className="grid grid-cols-[34px_1fr] gap-3 border-b border-[#ecece4] pb-4 last:border-0 last:pb-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf0e8] text-[#657653]"><area.Icon size={17} aria-hidden="true" /></div>
                  <div>
                    <div className="flex items-center gap-2"><span className="font-mono text-[11px] text-[#a77857]">{area.number}</span><h2 className="text-sm font-bold text-[#303b32]">{area.title}</h2></div>
                    <p className="mt-1 text-sm font-medium leading-6 text-[#626c63]">{area.items}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-7 flex items-center gap-2 border-t border-[#ecece4] pt-5 text-sm font-medium text-[#626c63]">
              <span className="h-2 w-2 rounded-full bg-[#82916f]" />
              Building and improving full-stack projects
            </div>
          </Motion.aside>
        </div>
      </section>
      <ResumeModal isOpen={openResume} onClose={() => setOpenResume(false)} />
      <IntroductionVideoModal isOpen={openIntroduction} onClose={() => setOpenIntroduction(false)} />
    </>
  )
}

export default Landing
