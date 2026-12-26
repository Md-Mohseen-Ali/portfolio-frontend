import { useEffect, useRef, useState } from "react"
import { motion as Motion } from "framer-motion"
import { FiFileText, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi"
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
  const [hidden, setHidden] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light")
  const lastScrollY = useRef(0)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme

    try {
      window.localStorage.setItem("portfolio-theme", theme)
    } catch {
      // The theme still works for this session when browser storage is unavailable.
    }

    const themeColor = document.querySelector('meta[name="theme-color"]')
    themeColor?.setAttribute("content", theme === "dark" ? "#111813" : "#f4f1e9")
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastScrollY.current

      setScrolled(currentY > 36)

      // Keep the navigation available near the top. Further down, hide it
      // while scrolling down and reveal it as soon as the user scrolls up.
      if (currentY <= 100) {
        setHidden(false)
      } else if (!mobileOpen && delta > 6) {
        setHidden(true)
      } else if (delta < -6) {
        setHidden(false)
      }

      lastScrollY.current = currentY

      let current = "home"
      for (const item of navItems) {
        const section = document.getElementById(item.id)
        if (section && currentY >= section.offsetTop - 150) current = item.id
      }
      setActive(current)
    }

    const handleResize = () => {
      if (window.innerWidth >= 1280) setMobileOpen(false)
    }

    lastScrollY.current = window.scrollY
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [mobileOpen])

  const renderNavItems = (mobile = false) =>
    navItems.map((item) => (
      <li key={item.id}>
        <a
          href={"#" + item.id}
          aria-current={active === item.id ? "location" : undefined}
          onClick={() => mobile && setMobileOpen(false)}
          className={
            "block whitespace-nowrap rounded-lg px-3 py-2.5 text-[13px] font-semibold tracking-[0.005em] transition-colors duration-200 2xl:text-sm " +
            (active === item.id
              ? "bg-[#e7ecdf] text-[#35482f] ring-1 ring-inset ring-[#d5dfca]"
              : "text-[#344037] hover:bg-[#f0f2ec] hover:text-[#263129]")
          }
        >
          {item.name}
        </a>
      </li>
    ))

  return (
    <>
      <Motion.nav
        aria-label="Main navigation"
        initial={{ y: -30, opacity: 0 }}
        animate={{
          y: hidden && !mobileOpen ? "-140%" : "0%",
          opacity: hidden && !mobileOpen ? 0 : 1,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onFocusCapture={() => setHidden(false)}
        className={
          "fixed inset-x-0 z-50 mx-auto w-[calc(100%-2rem)] max-w-7xl " +
          (scrolled ? "top-2" : "top-3")
        }
      >
        <div
          className={
            "relative flex items-center justify-between rounded-2xl border bg-[#fffdf8] px-3 py-2.5 transition-all duration-300 sm:px-4 lg:px-5 " +
            (scrolled
              ? "border-[#cbd3c4] shadow-[0_12px_34px_rgba(38,49,41,0.13)]"
              : "border-[#d8ddd1] shadow-[0_8px_26px_rgba(38,49,41,0.09)]")
          }
        >
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            aria-label="Mohseen, back to home"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg py-1 text-xl font-extrabold tracking-[-0.045em] text-[#263129] transition-opacity hover:opacity-80"
          >
            Mohseen<span className="-ml-2 text-[#657653]">.</span>
            <span className="ml-1 hidden border-l border-[#d8ddd1] pl-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#68745b] 2xl:inline">
              Portfolio
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 xl:flex">{renderNavItems()}</ul>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme(current => current === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#cbd4c4] bg-[#edf0e8] text-[#344b37] transition-colors hover:border-[#a9b69d] hover:bg-[#e3e9dc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#536644]"
            >
              {theme === "dark" ? <FiSun size={19} aria-hidden="true" /> : <FiMoon size={19} aria-hidden="true" />}
            </button>

            <Motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setOpenResume(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#536644] px-3.5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#405235] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#536644] sm:px-4"
            >
              <FiFileText aria-hidden="true" size={16} />
              Resume
            </Motion.button>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#cbd4c4] bg-[#edf0e8] text-[#344b37] transition-colors hover:border-[#a9b69d] hover:bg-[#e3e9dc] xl:hidden"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? <FiX size={21} /> : <FiMenu size={21} />}
            </button>
          </div>

          {mobileOpen && (
            <Motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -7 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-[#d8ddd1] bg-[#fffdf8] p-3 shadow-[0_14px_36px_rgba(38,49,41,0.16)] xl:hidden"
            >
              <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#74806d]">
                Navigate to
              </p>
              <ul className="grid grid-cols-2 gap-1.5">{renderNavItems(true)}</ul>
            </Motion.div>
          )}
        </div>
      </Motion.nav>

      <ResumeModal isOpen={openResume} onClose={() => setOpenResume(false)} />
    </>
  )
}

export default Navbar
