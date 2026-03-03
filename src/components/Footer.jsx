import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-linear-to-br from-green-500 to-green-600"></div>
              <div className="text-lg font-bold">DAIET</div>
            </div>
            <p className="mt-3 text-sm text-gray-400">Fitness and nutrition for high performers.</p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="font-semibold mb-2">Explore</div>
              <ul className="space-y-1 text-sm text-gray-400">
                <li><Link to="/programs" className="hover:text-white">Programs</Link></li>
                <li><Link to="/recipes" className="hover:text-white">Recipes</Link></li>
                <li><Link to="/bmi" className="hover:text-white">BMI Calculator</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-2">Company</div>
              <ul className="space-y-1 text-sm text-gray-400">
                <li><Link to="/testimonials" className="hover:text-white">Testimonials</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="md:text-right">
            <div className="text-sm text-gray-400">© {new Date().getFullYear()} DAIET. All rights reserved.</div>
            <div className="mt-3 flex md:justify-end gap-3">
              <a href="https://twitter.com" target="_blank" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 hover:bg-white/10">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M22 5.8c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.8.5-1.7.9-2.6 1.1a3.8 3.8 0 0 0-6.6 3.5A10.8 10.8 0 0 1 3 4.8a3.8 3.8 0 0 0 1.2 5.1c-.6 0-1.2-.2-1.7-.5 0 1.8 1.3 3.3 3 3.7-.6.2-1.3.2-1.9.1.6 1.5 2 2.6 3.7 2.6A7.7 7.7 0 0 1 2 18.6a10.9 10.9 0 0 0 16.7-9.2v-.5c.8-.6 1.5-1.3 2.1-2.1z" fill="currentColor"/></svg>
              </a>
              <a href="https://instagram.com" target="_blank" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 hover:bg-white/10">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm7-.5a1.5 1.5 0 1 0-3.001.001A1.5 1.5 0 0 0 19 5.5z" fill="currentColor"/></svg>
              </a>
              <a href="https://github.com" target="_blank" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 hover:bg-white/10">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.9 1.6 2.9 1.1.1-.8.4-1.4.8-1.8-2.2-.3-4.5-1.1-4.5-5a4 4 0 0 1 1.1-2.8 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.7 1a9.2 9.2 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1a3.6 3.6 0 0 1 .1 2.7 4 4 0 0 1 1.1 2.8c0 3.9-2.3 4.7-4.5 5 .4.3.8 1 .8 2v3c0 .3.2.6.7.5A10 10 0 0 0 12 2z" fill="currentColor"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
