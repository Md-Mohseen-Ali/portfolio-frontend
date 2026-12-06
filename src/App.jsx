import { MotionConfig } from "framer-motion"
import { Analytics } from "@vercel/analytics/react"

import Navbar from "./components/Navbar"
import CustomCursor from "./components/CustomCursor"
import Landing from "./sections/Landing"
import About from "./sections/About"
import Projects from "./sections/Projects"
import Skills from "./sections/Skills"
import Training from "./sections/Training"
import Certifications from "./sections/Certifications"
import Achievements from "./sections/Achievements"
import Contact from "./sections/Contact"

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <div className="min-h-screen overflow-x-hidden bg-[#f4f1e9] text-[#263129]">
        <Navbar />
        <main>
          <Landing />
          <About />
          <Skills />
          <Projects />
          <Training />
          <Certifications />
          <Achievements />
          <Contact />
        </main>
      </div>
      <Analytics />
    </MotionConfig>
  )
}

export default App
