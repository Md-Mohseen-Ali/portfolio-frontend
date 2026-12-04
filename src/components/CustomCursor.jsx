import { motion as Motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect, useState } from "react"

function CustomCursor() {
  const mouseX = useMotionValue(-40)
  const mouseY = useMotionValue(-40)
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.45 })
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.45 })
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!finePointer.matches || reducedMotion.matches) return undefined

    setEnabled(true)
    document.documentElement.classList.add("custom-cursor-enabled")

    const move = (event) => {
      mouseX.set(event.clientX - 17)
      mouseY.set(event.clientY - 17)
    }
    const detectInteractiveTarget = (event) => {
      const target = event.target
      setHovering(target instanceof Element && Boolean(
        target.closest("a, button, input, textarea, select, [role='button'], label")
      ))
    }
    const resetHover = () => setHovering(false)

    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerover", detectInteractiveTarget, { passive: true })
    window.addEventListener("pointerout", resetHover, { passive: true })

    return () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerover", detectInteractiveTarget)
      window.removeEventListener("pointerout", resetHover)
      document.documentElement.classList.remove("custom-cursor-enabled")
    }
  }, [mouseX, mouseY])

  if (!enabled) return null

  return (
    <>
      <Motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.35 : 1,
          borderColor: hovering ? "#b97858" : "#657653",
          backgroundColor: hovering ? "rgba(185,120,88,0.06)" : "rgba(101,118,83,0.04)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="pointer-events-none fixed left-0 top-0 z-[99999] hidden h-[34px] w-[34px] rounded-full border-[1.5px] md:block"
      />
      <Motion.div
        aria-hidden="true"
        style={{ x: mouseX, y: mouseY, translateX: 13.5, translateY: 13.5 }}
        animate={{ scale: hovering ? 0.65 : 1, backgroundColor: hovering ? "#b97858" : "#657653" }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
        className="pointer-events-none fixed left-0 top-0 z-[100000] hidden h-[7px] w-[7px] rounded-full md:block"
      />
    </>
  )
}

export default CustomCursor
