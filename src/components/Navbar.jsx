import { useEffect, useState } from "react"
import { motion as Motion } from "framer-motion"
import { FiFileText, FiMenu, FiX } from "react-icons/fi"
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
      setScrolled(window.scrollY > 36)
      let current = "home"
      for (const item of navItems) {
        const section = document.getElementById(item.id)
        if (section && window.scrollY >= section.offsetTop - 150) current = item.id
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

  const renderNavItems = (mobile = false) =>
    navItems.map((item) => (
      <li key={item.id}>
        <a
          href={"#" + item.id}
          aria-current={active === item.id ? "location" : undefined}
          onClick={() => mobile && setMobileOpen(false)}
          className={"block rounded-md px-3 py-2 text-sm font-medium transition-colors " + (
            active === item.id
              ? "bg-[#e6eadf] text-[#46583d]"
              : "text-[#59645b] hover:bg-[#eceee6] hover:text-[#263129]"
          )}
        >
          {item.name}
        </a>
      </li>
    ))

  return (
    <>
      <Motion.nav
        aria-label="Main navigation"
        initial={{ y: -34, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={"fixed left-0 top-0 z-50 w-full transition-all duration-300 " + (
          scrolled
            ? "border-b border-[#e0e1d9] bg-[#f4f1e9]/95 py-2 shadow-[0_4px_22px_rgba(38,49,41,0.04)]"
            : "bg-[#f4f1e9]/80 py-4"
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-6">
          <a href="#home" onClick={() => setMobileOpen(false)} className="text-xl font-bold tracking-tight text-[#263129]">
            Mohseen<span className="text-[#657653]">.</span>
          </a>
          <ul className="hidden items-center gap-1 xl:flex">{renderNavItems()}</ul>
          <div className="flex items-center gap-2">
            <Motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setOpenResume(true)}
              className="inline-flex items-center gap-2 rounded-md bg-[#657653] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4f6043] sm:px-5"
            >
              <FiFileText aria-hidden="true" size={16} />
              Resume
            </Motion.button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#d7dbd0] text-[#263129] xl:hidden"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(value => !value)}
            >
              {mobileOpen ? <FiX size={21} /> : <FiMenu size={21} />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <Motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute left-0 right-0 top-full border-b border-[#e0e1d9] bg-[#f4f1e9] px-5 py-4 shadow-lg xl:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">{renderNavItems(true)}</ul>
          </Motion.div>
        )}
      </Motion.nav>
      <ResumeModal isOpen={openResume} onClose={() => setOpenResume(false)} />
    </>
  )
}

export default Navbar
