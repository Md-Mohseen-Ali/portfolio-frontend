import { motion as Motion } from "framer-motion"
import { useState } from "react"
import { FaGithub, FaLinkedin } from "react-icons/fa"

const CONTACT_API_URL = (
  import.meta.env.VITE_CONTACT_API_URL ||
  "https://contact-backend-0fv8.onrender.com"
).replace(/\/$/, "")

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setSuccess(null)

    try {
      const response = await fetch(`${CONTACT_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        throw new Error("The server could not save your message.")
      }

      setSuccess(true)
      setForm({ name: "", email: "", message: "" })
    } catch {
      setSuccess(false)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 sm:px-6"
    >
      <Motion.div
        aria-hidden="true"
        animate={{ x: [0, 90, -90, 0], y: [0, -45, 45, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-10 top-20 h-[min(80vw,600px)] w-[min(80vw,600px)] rounded-full bg-indigo-500/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <Motion.h2
          id="contact-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 text-center text-3xl font-bold sm:text-4xl md:text-5xl"
        >
          Contact <span className="text-indigo-400">Me</span>
        </Motion.h2>

        <Motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-5 rounded-2xl border border-indigo-400/20 bg-white/10 p-5 shadow-2xl shadow-indigo-500/10 backdrop-blur-xl sm:p-8"
        >
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-gray-200">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              autoComplete="name"
              maxLength={100}
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-white/20 bg-[#0f172a]/70 p-3 text-white outline-none transition placeholder:text-gray-500 focus:border-indigo-400"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-gray-200">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-white/20 bg-[#0f172a]/70 p-3 text-white outline-none transition placeholder:text-gray-500 focus:border-indigo-400"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-gray-200">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              maxLength={2000}
              placeholder="How can I help?"
              value={form.message}
              onChange={handleChange}
              required
              className="w-full resize-y rounded-lg border border-white/20 bg-[#0f172a]/70 p-3 text-white outline-none transition placeholder:text-gray-500 focus:border-indigo-400"
            />
            <p className="mt-1 text-right text-xs text-gray-500">
              {form.message.length}/2000
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-indigo-500 py-3 font-medium transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          <p aria-live="polite" role="status" className="min-h-5 text-center text-sm">
            {success === true && (
              <span className="text-green-400">Your message has been received.</span>
            )}
            {success === false && (
              <span className="text-red-400">
                We couldn't submit your message. Please try again later.
              </span>
            )}
          </p>
        </Motion.form>

        <div className="mt-10 text-center">
          <p className="mb-4 text-gray-400">Let's Connect</p>
          <div className="flex justify-center gap-5">
            <a
              href="https://linkedin.com/in/md-mohseen-ali-"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open LinkedIn profile"
              className="rounded-full border border-indigo-400/30 bg-indigo-500/20 p-3 transition hover:bg-indigo-500/40"
            >
              <FaLinkedin size={22} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/Md-Mohseen-Ali"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub profile"
              className="rounded-full border border-indigo-400/30 bg-indigo-500/20 p-3 transition hover:bg-indigo-500/40"
            >
              <FaGithub size={22} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
