import { Link } from 'react-router-dom';
import { useState } from 'react';

function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="border-t border-primary-900/20 bg-gradient-to-br from-dark-900 via-primary-900 to-dark-900 text-white">
      {/* Upper footer: 4 columns */}
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Services with icons */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/90">Services</h3>
            <ul className="mt-6 space-y-5 text-sm text-white/70">
              <li className="flex items-start gap-3 transition hover:text-white">
                <span className="mt-0.5 shrink-0 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 p-2 text-white shadow-lg shadow-primary-500/30">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                </span>
                Worldwide Shipping
              </li>
              <li className="flex items-start gap-3 transition hover:text-white">
                <span className="mt-0.5 shrink-0 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 p-2 text-white shadow-lg shadow-primary-500/30">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </span>
                Money-Back Guarantee
              </li>
              <li className="flex items-start gap-3 transition hover:text-white">
                <span className="mt-0.5 shrink-0 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 p-2 text-white shadow-lg shadow-primary-500/30">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </span>
                Secure Payments
              </li>
              <li className="flex items-start gap-3 transition hover:text-white">
                <span className="mt-0.5 shrink-0 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 p-2 text-white shadow-lg shadow-primary-500/30">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                </span>
                Online Customer Service
              </li>
            </ul>
          </div>
          {/* Column 2: Online Pharmacy links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/90">Online Pharmacy</h3>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              <li><Link to="/shop" className="transition hover:text-white hover:translate-x-1 inline-block">Shop</Link></li>
              <li><Link to="/shop" className="transition hover:text-white hover:translate-x-1 inline-block">Categories</Link></li>
              <li><Link to="/" className="transition hover:text-white hover:translate-x-1 inline-block">About Us</Link></li>
              <li><Link to="/shop" className="transition hover:text-white hover:translate-x-1 inline-block">Contact Us</Link></li>
            </ul>
          </div>
          {/* Column 3: Our Company */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/90">Our Company</h3>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              <li><a href="#team" className="transition hover:text-white hover:translate-x-1 inline-block">Our Team</a></li>
              <li><a href="#career" className="transition hover:text-white hover:translate-x-1 inline-block">Career</a></li>
              <li><a href="#news" className="transition hover:text-white hover:translate-x-1 inline-block">News</a></li>
            </ul>
          </div>
          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/90">Subscribe to our newsletter</h3>
            <p className="mt-3 text-sm text-white/70">Get updates on offers and health tips.</p>
            <form className="mt-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/50 backdrop-blur-sm transition focus:border-primary-400 focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-primary-400/50"
                />
                <button type="submit" className="rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-0.5">Subscribe</button>
              </div>
            </form>
          </div>
        </div>
        {/* Bottom bar: copyright + payment icons */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/60">© {new Date().getFullYear()} Moving Medicine. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 backdrop-blur-sm">
              <span className="text-xs font-semibold text-white/80">Visa</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 backdrop-blur-sm">
              <span className="text-xs font-semibold text-white/80">Mastercard</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 backdrop-blur-sm">
              <span className="text-xs font-semibold text-white/80">Amex</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 backdrop-blur-sm">
              <span className="text-xs font-semibold text-white/80">PayPal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
