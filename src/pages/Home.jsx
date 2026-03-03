import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function Counter({ to, duration = 1500, suffix = '' }) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let raf
    const start = performance.now()
    const animate = (now) => {
      const p = Math.min(1, (now - start) / duration)
      setValue(Math.round(p * to))
      if (p < 1) raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [to, duration])
  return (
    <div className="text-3xl md:text-4xl font-extrabold text-white">
      {value}
      {suffix}
    </div>
  )
}

export default function Home() {
  const [yearly, setYearly] = useState(false)
  const prices = useMemo(
    () => ({
      pro: yearly ? 499 : 49,
      coach: yearly ? 999 : 99,
    }),
    [yearly]
  )

  return (
    <div className="space-y-20">
      <section className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-gray-300">
            Premium Fitness Programs
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            Transform Your Body. Transform Your Life.
          </h1>
          <p className="mt-4 text-lg text-gray-300">
            Science-backed training and nutrition built for results. Personalized plans. Real progress.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link to="/programs" className="btn-primary">
              Start Now
            </Link>
            <Link to="/programs" className="btn-ghost">
              View Programs
            </Link>
          </div>
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 -bottom-40 h-80 blur-3xl opacity-60">
          <div className="mx-auto h-full max-w-3xl rounded-full bg-green-500/20"></div>
        </div>
      </section>

      <section className="glass rounded-2xl p-6 md:p-8">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-sm text-gray-400">Calories Burned</div>
            <Counter to={125000} suffix="" />
          </div>
          <div>
            <div className="text-sm text-gray-400">Active Users</div>
            <Counter to={8400} />
          </div>
          <div>
            <div className="text-sm text-gray-400">Success Rate</div>
            <div className="text-3xl md:text-4xl font-extrabold text-white">98%</div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Pricing</h2>
          <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 p-1">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-lg px-3 py-1 text-sm ${!yearly ? 'bg-white/10 text-white' : 'text-gray-300'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`rounded-lg px-3 py-1 text-sm ${yearly ? 'bg-white/10 text-white' : 'text-gray-300'}`}
            >
              Yearly
            </button>
          </div>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <motion.div
            whileHover={{ y: -3, scale: 1.01 }}
            className="glass rounded-2xl p-6"
          >
            <div className="text-sm text-gray-400">Fat Loss Pro</div>
            <div className="mt-1 text-3xl font-extrabold">${prices.pro}{!yearly && <span className="text-base font-semibold text-gray-400">/mo</span>}</div>
            <ul className="mt-4 space-y-2 text-sm text-gray-300">
              <li>Structured workouts</li>
              <li>Macro calculator</li>
              <li>Progress tracking</li>
            </ul>
            <Link to="/programs" className="btn-primary mt-6 inline-flex">Choose Plan</Link>
          </motion.div>
          <motion.div
            whileHover={{ y: -3, scale: 1.01 }}
            className="glass rounded-2xl p-6 border-green-500/40"
            style={{ boxShadow: '0 0 35px rgba(34,197,94,0.2)' }}
          >
            <div className="text-sm text-gray-400">Custom Coaching</div>
            <div className="mt-1 text-3xl font-extrabold">${prices.coach}{!yearly && <span className="text-base font-semibold text-gray-400">/mo</span>}</div>
            <ul className="mt-4 space-y-2 text-sm text-gray-300">
              <li>Personalized plans</li>
              <li>1:1 coaching</li>
              <li>Weekly check-ins</li>
            </ul>
            <Link to="/programs" className="btn-primary mt-6 inline-flex">Choose Plan</Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
