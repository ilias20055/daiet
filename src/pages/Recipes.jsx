import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Modal from '../components/Modal.jsx'

const all = [
  {
    id: 1,
    name: 'Grilled Chicken Bowl',
    category: 'High Protein',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop',
    calories: 520,
    protein: 45,
    details: 'Chicken breast, quinoa, avocado, greens, olive oil.',
  },
  {
    id: 2,
    name: 'Keto Salmon Salad',
    category: 'Low Carb',
    img: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=1200&auto=format&fit=crop',
    calories: 430,
    protein: 32,
    details: 'Salmon, mixed greens, cucumber, feta, lemon vinaigrette.',
  },
  {
    id: 3,
    name: 'Tofu Veggie Stir-fry',
    category: 'Vegan',
    img: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=1200&auto=format&fit=crop',
    calories: 410,
    protein: 24,
    details: 'Tofu, broccoli, bell peppers, tamari, sesame oil.',
  },
  {
    id: 4,
    name: 'Egg White Omelette',
    category: 'High Protein',
    img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1200&auto=format&fit=crop',
    calories: 290,
    protein: 28,
    details: 'Egg whites, spinach, mushrooms, tomato, herbs.',
  },
]

const filters = ['All', 'Low Carb', 'High Protein', 'Vegan']

export default function Recipes() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)
  const list = useMemo(
    () => (active === 'All' ? all : all.filter((r) => r.category === active)),
    [active]
  )

  return (
    <div>
      <div className="max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-extrabold">Recipes</h1>
        <p className="mt-2 text-gray-300">Delicious options that support your goals.</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`rounded-xl border border-white/15 px-4 py-2 text-sm ${active === f ? 'bg-white/10 text-white' : 'text-gray-300 hover:bg-white/10'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((r) => (
          <motion.div
            key={r.id}
            whileHover={{ y: -4, scale: 1.01 }}
            className="group glass rounded-2xl overflow-hidden"
          >
            <div className="relative h-40 overflow-hidden">
              <img src={r.img} alt={r.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-3 left-3 text-xs rounded-full bg-black/60 px-2 py-1">{r.category}</div>
            </div>
            <div className="p-5">
              <div className="font-semibold">{r.name}</div>
              <div className="mt-2 flex items-center gap-3 text-sm text-gray-300">
                <span>{r.calories} kcal</span>
                <span className="h-1 w-1 rounded-full bg-gray-500"></span>
                <span>{r.protein}g protein</span>
              </div>
              <button
                onClick={() => setSelected(r)}
                className="btn-primary mt-4 inline-flex"
              >
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name}
      >
        {selected && (
          <div>
            <img src={selected.img} alt={selected.name} className="h-40 w-full rounded-xl object-cover" />
            <div className="mt-4 grid grid-cols-3 text-center text-sm">
              <div>
                <div className="text-gray-400">Calories</div>
                <div className="font-semibold">{selected.calories}</div>
              </div>
              <div>
                <div className="text-gray-400">Protein</div>
                <div className="font-semibold">{selected.protein}g</div>
              </div>
              <div>
                <div className="text-gray-400">Category</div>
                <div className="font-semibold">{selected.category}</div>
              </div>
            </div>
            <div className="mt-4 text-gray-200">{selected.details}</div>
          </div>
        )}
      </Modal>
    </div>
  )
}
