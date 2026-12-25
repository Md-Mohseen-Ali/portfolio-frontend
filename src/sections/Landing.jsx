import { motion as Motion } from "framer-motion"
import { useState } from "react"
import { FiPlay } from "react-icons/fi"
import ResumeModal from "../components/ResumeModal"

const VIMEO_EMBED_URL =
  "https://player.vimeo.com/video/1257949845?dnt=1&title=0&byline=0&portrait=0"

function Landing() {
  const [openResume, setOpenResume] = useState(false)

  return (
    <>
      <section id="home" aria-labelledby="hero-title" className="relative flex min-h-[94svh] items-center overflow-hidden bg-[#f4f1e9] px-5 pb-16 pt-32 sm:px-6">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[#e2e1d8]" />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,.9fr)] lg:gap-14">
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
              <a href="#introduction-video" className="inline-flex items-center gap-2 rounded-md border border-[#9aa88e] bg-[#edf0e8] px-5 py-3 text-sm font-bold text-[#35472f] transition hover:-translate-y-0.5 hover:border-[#657653] hover:bg-[#e4e9de]">
                <FiPlay size={15} aria-hidden="true" /> Watch introduction
              </a>
              <button type="button" onClick={() => setOpenResume(true)} className="rounded-md border border-[#cbd1c4] bg-[#fffdf8] px-5 py-3 text-sm font-semibold text-[#303b32] transition hover:-translate-y-0.5 hover:border-[#8c9a7d]">View CV</button>
              <a href="/resume.pdf" download="Md_Mohseen_Ali_Resume.pdf" className="rounded-md px-4 py-3 text-sm font-semibold text-[#596b4b] transition hover:bg-[#e8eadf]">Download CV ↓</a>
            </Motion.div>
            <Motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.5 }} className="mt-10 text-sm font-medium tracking-wide text-[#687268]">
              B.Tech Computer Science & Engineering · Lovely Professional University
            </Motion.p>
          </div>

          <Motion.aside
            id="introduction-video"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.65, ease: "easeOut" }}
            className="overflow-hidden rounded-2xl border border-[#d8ddd0] bg-[#fffdf8] shadow-[0_22px_60px_rgba(38,49,41,0.12)]"
            aria-labelledby="introduction-video-heading"
          >
            <div className="flex items-start justify-between gap-4 px-5 pb-4 pt-5 sm:px-6 sm:pt-6">
              <div>
                <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#826d53]">
                  <span className="h-2 w-2 rounded-full bg-[#82916f]" />
                  A personal introduction
                </p>
                <h2 id="introduction-video-heading" className="text-xl font-bold tracking-tight text-[#263129] sm:text-2xl">
                  Get to know me
                </h2>
                <p className="mt-1 text-sm leading-6 text-[#69746a]">
                  My background, interests and the kind of work I enjoy building.
                </p>
              </div>
              <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#edf0e8] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#536644]">
                <FiPlay size={11} aria-hidden="true" /> Video
              </span>
            </div>

            <div className="aspect-video w-full bg-[#202720]">
              <iframe
                src={VIMEO_EMBED_URL}
                title="Introduction video of Mohseen Ali"
                className="h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
              <p className="text-xs font-medium text-[#69746a]">
                Java · Spring Boot · REST APIs · Databases
              </p>
              <a
                href="https://vimeo.com/1257949845"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#536644] transition hover:text-[#35472f]"
              >
                Open on Vimeo ↗
              </a>
            </div>
          </Motion.aside>
        </div>
      </section>
      <ResumeModal isOpen={openResume} onClose={() => setOpenResume(false)} />
    </>
  )
}

export default Landing
