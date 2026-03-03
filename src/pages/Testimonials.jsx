import { motion } from 'framer-motion'

const IMG_BASE = `${import.meta.env.BASE_URL}images/`

const items = [
  {
    name: 'Alex',
    before: `${IMG_BASE}testimonial-alex-before.jpg`,
    after: `${IMG_BASE}testimonial-alex-after.jpg`,
    text: 'Dropped 12kg in 12 weeks with Fat Loss Pro.',
    stars: 5,
  },
  {
    name: 'Maya',
    before: `${IMG_BASE}testimonial-maya-before.jpg`,
    after: `${IMG_BASE}testimonial-maya-after.jpg`,
    text: 'Stronger than ever. Muscle Builder X is elite.',
    stars: 5,
  },
  {
    name: 'Jordan',
    before: `${IMG_BASE}testimonial-jordan-before.jpg`,
    after: `${IMG_BASE}testimonial-jordan-after.jpg`,
    text: 'Custom coaching kept me accountable and consistent.',
    stars: 5,
  },
]

function Stars({ n }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-green-500">
          <path d="M12 2l2.9 6.3L22 9.2l-5 4.7 1.2 6.9L12 17.8 5.8 20.8 7 13.9 2 9.2l7.1-1L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <div>
      <div className="max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-extrabold">Testimonials</h1>
        <p className="mt-2 text-gray-300">Real results from real clients.</p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-0">
              <img src={t.before} alt={`${t.name} before`} loading="lazy" decoding="async" className="h-40 w-full object-cover" />
              <img src={t.after} alt={`${t.name} after`} loading="lazy" decoding="async" className="h-40 w-full object-cover" />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <div className="font-semibold">{t.name}</div>
                <Stars n={t.stars} />
              </div>
              <p className="mt-2 text-sm text-gray-300">{t.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
