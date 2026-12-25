import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { motion as Motion } from "framer-motion"

const VIMEO_EMBED_URL = "https://player.vimeo.com/video/1257949845?dnt=1"

function IntroductionVideoModal({ isOpen, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement
    document.body.style.overflow = "hidden"
    dialogRef.current?.querySelector("button")?.focus()

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll('button:not([disabled]), iframe, a[href]')
        )
        if (!focusable.length) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100000] flex items-center justify-center bg-[#202720]/85 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <Motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="introduction-video-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#151c16] shadow-2xl outline-none"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#b4c0a8]">A quick introduction</p>
            <h2 id="introduction-video-title" className="mt-1 text-base font-semibold text-white sm:text-lg">
              Get to know me
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close introduction video"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-2xl leading-none text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            ×
          </button>
        </div>
        <div className="aspect-video w-full bg-black">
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
      </Motion.div>
    </div>,
    document.body
  )
}

export default IntroductionVideoModal
