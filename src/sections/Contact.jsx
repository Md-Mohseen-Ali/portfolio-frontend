import { motion as Motion } from "framer-motion"
import { useState } from "react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { FiSend } from "react-icons/fi"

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
    setForm(current => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setSuccess(null)
    try {
      const response = await fetch(CONTACT_API_URL + "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error("The server could not save your message.")
      setSuccess(true)
      setForm({ name: "", email: "", message: "" })
    } catch {
      setSuccess(false)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 sm:px-6">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div className="self-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#826d53]">Get in touch</p>
          <Motion.h2 id="contact-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-3xl font-bold tracking-tight text-[#263129] sm:text-4xl md:text-5xl">
            Contact<span className="text-[#657653]">.</span>
          </Motion.h2>
          <p className="mt-5 max-w-md text-base font-medium leading-8 text-[#5e695f]">
            Have a role, project or technical conversation in mind? Send a note and I’ll get back to you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://linkedin.com/in/md-mohseen-ali-" target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile" className="social-link inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#d7dbd0] bg-[#fffdf8] text-[#657653] transition hover:-translate-y-1 hover:border-[#aebca3] hover:text-[#4f6043]">
              <FaLinkedin size={21} aria-hidden="true" />
            </a>
            <a href="https://github.com/Md-Mohseen-Ali" target="_blank" rel="noopener noreferrer" aria-label="Open GitHub profile" className="social-link inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#d7dbd0] bg-[#fffdf8] text-[#657653] transition hover:-translate-y-1 hover:border-[#aebca3] hover:text-[#4f6043]">
              <FaGithub size={21} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-8 text-sm font-medium text-[#6c766d]">Based in India · Open to opportunities</p>
        </div>

        <Motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="space-y-5 rounded-xl border border-[#dedfd5] bg-[#fffdf8] p-5 shadow-[0_16px_45px_rgba(38,49,41,0.055)] sm:p-8"
        >
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-[#39463c]">Name</label>
            <input id="contact-name" type="text" name="name" autoComplete="name" maxLength={100} placeholder="Your name" value={form.name} onChange={handleChange} required className="w-full rounded-lg border border-[#d8ddd3] bg-[#faf9f4] px-4 py-3.5 text-base text-[#263129] outline-none transition placeholder:text-[#899287] focus:border-[#657653] focus:ring-2 focus:ring-[#657653]/15" />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-bold text-[#39463c]">Email</label>
            <input id="contact-email" type="email" name="email" autoComplete="email" maxLength={254} placeholder="you@example.com" value={form.email} onChange={handleChange} required className="w-full rounded-lg border border-[#d8ddd3] bg-[#faf9f4] px-4 py-3.5 text-base text-[#263129] outline-none transition placeholder:text-[#899287] focus:border-[#657653] focus:ring-2 focus:ring-[#657653]/15" />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-[#39463c]">Message</label>
            <textarea id="contact-message" name="message" rows={5} maxLength={2000} placeholder="How can I help?" value={form.message} onChange={handleChange} required className="w-full resize-y rounded-lg border border-[#d8ddd3] bg-[#faf9f4] px-4 py-3.5 text-base leading-7 text-[#263129] outline-none transition placeholder:text-[#899287] focus:border-[#657653] focus:ring-2 focus:ring-[#657653]/15" />
            <p className="mt-2 text-right text-xs font-medium text-[#758074]">{form.message.length}/2000 characters</p>
          </div>
          <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#657653] py-3.5 text-sm font-bold text-white transition hover:bg-[#4f6043] disabled:cursor-not-allowed disabled:opacity-55">
            <FiSend size={16} aria-hidden="true" />
            {loading ? "Sending..." : "Send message"}
          </button>
          <p aria-live="polite" role="status" className="min-h-5 text-center text-sm font-semibold">
            {success === true && <span className="text-[#45643d]">Your message has been received.</span>}
            {success === false && <span className="text-[#a44839]">We couldn't submit your message. Please try again later.</span>}
          </p>
        </Motion.form>
      </div>
    </section>
  )
}

export default Contact
