import { motion as Motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect } from "react"

function CustomCursor() {
  const mouseX = useMotionValue(-40)
  const mouseY = useMotionValue(-40)
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 })

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)").matches) {
      return undefined
    }

    const move = (event) => {
      mouseX.set(event.clientX - 16)
      mouseY.set(event.clientY - 16)
    }
    window.addEventListener("mousemove", move, { passive: true })
    return () => window.removeEventListener("mousemove", move)
  }, [mouseX, mouseY])

  return (
    <Motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-8 w-8 rounded-full bg-indigo-500/30 blur-md md:block"
    />
  )
}

export default CustomCursor
