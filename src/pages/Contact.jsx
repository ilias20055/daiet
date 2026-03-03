import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../hooks/useTheme.jsx'

export default function Contact() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required'
    if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setTimeout(() => {
      setSubmitted(true)
      setForm({ name: '', email: '', message: '' })
    }, 400)
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl md:text-4xl font-extrabold">Contact</h1>
      <p className={`mt-2 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>We will get back to you within 24 hours.</p>
      <div className="mt-6 glass rounded-2xl p-6">
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div>
            <label className={`text-sm ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className={`mt-1 w-full rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500/60 ${isDark ? 'border border-white/15 bg-white/5 placeholder:text-slate-400' : 'border border-slate-300 bg-white/90 text-slate-900 placeholder:text-slate-400'}`}
              placeholder="Your name"
            />
            {errors.name && <div className="mt-1 text-sm text-red-400">{errors.name}</div>}
          </div>
          <div>
            <label className={`text-sm ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`mt-1 w-full rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500/60 ${isDark ? 'border border-white/15 bg-white/5 placeholder:text-slate-400' : 'border border-slate-300 bg-white/90 text-slate-900 placeholder:text-slate-400'}`}
              placeholder="you@example.com"
            />
            {errors.email && <div className="mt-1 text-sm text-red-400">{errors.email}</div>}
          </div>
          <div>
            <label className={`text-sm ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>Message</label>
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              className={`mt-1 w-full rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500/60 ${isDark ? 'border border-white/15 bg-white/5 placeholder:text-slate-400' : 'border border-slate-300 bg-white/90 text-slate-900 placeholder:text-slate-400'}`}
              placeholder="Tell us about your goals"
            />
            {errors.message && <div className="mt-1 text-sm text-red-400">{errors.message}</div>}
          </div>
          <button className="btn-primary inline-flex w-fit" type="submit">
            Send Message
          </button>
        </form>
        <AnimatePresence>
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-2 text-green-400"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12l4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Message sent successfully</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
