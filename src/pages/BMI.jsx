import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

function getStatus(bmi) {
  if (bmi === 0 || Number.isNaN(bmi)) return { label: '', color: '' }
  if (bmi < 18.5) return { label: 'Underweight', color: 'text-yellow-400' }
  if (bmi < 25) return { label: 'Normal', color: 'text-green-500' }
  if (bmi < 30) return { label: 'Overweight', color: 'text-orange-400' }
  return { label: 'Obese', color: 'text-red-500' }
}

export default function BMI() {
  const [cm, setCm] = useState('')
  const [kg, setKg] = useState('')
  const bmi = useMemo(() => {
    const h = parseFloat(cm) / 100
    const w = parseFloat(kg)
    if (!h || !w) return 0
    return +(w / (h * h)).toFixed(1)
  }, [cm, kg])
  const status = getStatus(bmi)

  return (
    <div className="max-w-xl">
      <h1 className="text-3xl md:text-4xl font-extrabold">BMI Calculator</h1>
      <p className="mt-2 text-gray-300">Enter your height and weight to calculate your BMI.</p>

      <div className="mt-6 glass rounded-2xl p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm text-gray-300">Height (cm)</label>
            <input
              type="number"
              inputMode="decimal"
              value={cm}
              onChange={(e) => setCm(e.target.value)}
              placeholder="175"
              className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 outline-none focus:ring-2 focus:ring-green-500/60"
            />
          </div>
          <div>
            <label className="text-sm text-gray-300">Weight (kg)</label>
            <input
              type="number"
              inputMode="decimal"
              value={kg}
              onChange={(e) => setKg(e.target.value)}
              placeholder="70"
              className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 outline-none focus:ring-2 focus:ring-green-500/60"
            />
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          key={`${bmi}-${status.label}`}
          className="mt-6 rounded-2xl border border-white/10 bg-black/60 p-6 text-center"
        >
          <div className="text-sm text-gray-400">Your BMI</div>
          <div className="mt-1 text-5xl font-extrabold">{bmi ? bmi : '--'}</div>
          <div className={`mt-2 font-semibold ${status.color}`}>{status.label}</div>
          <div className="mt-4 h-2 w-full rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-linear-to-r from-green-500 via-yellow-400 to-red-500"
              style={{ width: `${Math.min(100, (bmi / 40) * 100)}%` }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
