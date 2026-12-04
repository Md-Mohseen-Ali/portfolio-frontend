import { useEffect, useState } from "react"
import { motion as Motion, useMotionValue, useTransform } from "framer-motion"
import ResumeModal from "../components/ResumeModal"

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Training", id: "training" },
  { name: "Certifications", id: "certifications" },
  { name: "Achievements", id: "achievements" },
  { name: "Contact", id: "contact" },
]

function Navbar() {
  const [active, setActive] = useState("home")
  const [openResume, setOpenResume] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      let current = "home"
      for (const item of navItems) {
        const section = document.getElementById(item.id)
        if (section && window.scrollY >= section.offsetTop - 140) {
          current = item.id
        }
      }
      setActive(current)
    }

    const handleResize = () => {
      if (window.innerWidth >= 1280) setMobileOpen(false)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const glowX = useTransform(mouseX, (value) => value - 120)
  const glowY = useTransform(mouseY, (value) => value - 120)

  const handleMouseMove = (event) => {
    mouseX.set(event.clientX)
    mouseY.set(event.clientY)
  }

  const renderNavItems = (mobile = false) =>
    navItems.map((item) => (
      <li key={item.id}>
        <a
          href={`#${item.id}`}
          aria-current={active === item.id ? "location" : undefined}
          onClick={() => mobile && setMobileOpen(false)}
          className={`block rounded-full px-3 py-2 text-sm transition-colors ${
            active === item.id
              ? "bg-indigo-500/20 text-indigo-200"
              : "text-gray-300 hover:bg-white/10 hover:text-white"
          }`}
        >
          {item.name}
        </a>
      </li>
    ))

  return (
    <>
      <Motion.nav
        aria-label="Main navigation"
        onMouseMove={handleMouseMove}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-indigo-400/10 bg-[#0f172a]/90 py-2 backdrop-blur-xl"
            : "bg-transparent py-4"
        }`}
      >
        <Motion.div
          aria-hidden="true"
          style={{ left: glowX, top: glowY }}
          className="pointer-events-none fixed z-0 hidden h-[250px] w-[250px] rounded-full bg-indigo-500/10 blur-3xl md:block"
        />

        <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-6">
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="text-xl font-bold text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text"
          >
            Mohseen.dev
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1 backdrop-blur-lg xl:flex">
            {renderNavItems()}
          </ul>

          <div className="flex items-center gap-2">
            <Motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setOpenResume(true)}
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-600 sm:px-5"
            >
              Resume
            </Motion.button>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-xl text-white xl:hidden"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? "×" : "☰"}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <Motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute left-0 right-0 top-full border-b border-white/10 bg-[#0f172a]/95 px-5 py-4 shadow-xl backdrop-blur-xl xl:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {renderNavItems(true)}
            </ul>
          </Motion.div>
        )}
      </Motion.nav>

      <ResumeModal
        isOpen={openResume}
        onClose={() => setOpenResume(false)}
      />
    </>
  )
}

export default Navbar
