import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const data = [
  {
    name: 'Fat Loss Pro',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',
    desc: 'Accelerated fat loss with structured training and nutrition.',
    price: 49,
  },
  {
    name: 'Muscle Builder X',
    img: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=1200&auto=format&fit=crop',
    desc: 'Hypertrophy-focused program for lean mass gains.',
    price: 59,
  },
  {
    name: 'Keto Advanced Plan',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
    desc: 'Ketogenic approach to burn fat and boost energy.',
    price: 39,
  },
  {
    name: 'Custom Coaching',
    img: 'https://images.unsplash.com/photo-1549068106-b024baf5062d?q=80&w=1200&auto=format&fit=crop',
    desc: '1:1 bespoke training and nutrition with coaching.',
    price: 99,
  },
]

export default function Programs() {
  return (
    <div>
      <div className="max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-extrabold">Programs</h1>
        <p className="mt-2 text-gray-300">Choose a plan tailored to your goals.</p>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((p) => (
          <motion.div
            key={p.name}
            whileHover={{ y: -4, scale: 1.01 }}
            className="group glass rounded-2xl overflow-hidden"
          >
            <div className="relative h-44 overflow-hidden">
              <img src={p.img} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <div className="text-lg font-bold">{p.name}</div>
                <div className="text-green-500 font-semibold">${p.price}/month</div>
              </div>
              <p className="mt-2 text-sm text-gray-300">{p.desc}</p>
              <Link className="btn-primary mt-4 inline-flex" to="/contact">Enroll</Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
