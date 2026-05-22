import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchMedicines } from '../services/medicineService';

const TRENDING_TABS = [
  { id: 'medicine', label: 'Medicine' },
  { id: 'covidcare', label: 'Covid Care' },
  { id: 'respiratory', label: 'Respiratory' },
  { id: 'babycare', label: 'Baby Care' },
];

const IMG = {
  heroDoctor: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80',
  doctorMale: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80',
  supplement: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80',
  detox: 'https://images.unsplash.com/photo-1550572017-edd951aa6f2e?w=300&q=80',
};

function Home() {
  const [products, setProducts] = useState([]);
  const [trendingTab, setTrendingTab] = useState('medicine');

  useEffect(() => {
    fetchMedicines().then((d) => setProducts(Array.isArray(d) ? d : [])).catch(() => setProducts([]));
  }, []);

  const trending = products.slice(0, 8);
  const recommended = products.slice(0, 6);
  const sidebarTrending = products.slice(0, 4);
  const sidebarRecommended = products.slice(4, 8);
  const popular = products.slice(0, 12);

  const addToCart = (m) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const i = cart.findIndex((x) => x.id === m.id);
    if (i >= 0) cart[i].quantity += 1;
    else cart.push({ ...m, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-primary-50 to-white pb-16">
      {/* Premium Hero Section with Green Gradient, Glassmorphism, and Floating Elements */}
      <section className="relative overflow-hidden rounded-b-3xl bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 md:rounded-b-[2rem]">
        {/* Animated background patterns */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px)' }} aria-hidden />
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-white/10 to-transparent" aria-hidden />
        
        {/* Floating medical cards with glassmorphism */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 hidden lg:block"
        >
          <div className="rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 p-4 shadow-glass">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/30 flex items-center justify-center">
                <span className="text-xl">💊</span>
              </div>
              <div className="text-white">
                <p className="text-sm font-semibold">Premium Quality</p>
                <p className="text-xs opacity-80">FDA Approved</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-20 right-20 hidden lg:block"
        >
          <div className="rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 p-4 shadow-glass">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/30 flex items-center justify-center">
                <span className="text-xl">🚚</span>
              </div>
              <div className="text-white">
                <p className="text-sm font-semibold">Fast Delivery</p>
                <p className="text-xs opacity-80">24/7 Service</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 md:flex-row md:py-16 lg:gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-white"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-1.5 text-sm font-medium shadow-lg shadow-white/10">
              <span className="font-bold">⭐ 4.9</span>
              <span>TOP RATED PHARMACY</span>
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">Premium Healthcare at Your Fingertips</h1>
            <p className="mt-4 text-lg text-white/90 md:text-xl">Get flat 35% off on your first medicine order. Quality medicines, delivered to your door.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-primary-600 shadow-xl shadow-white/20 transition-all hover:shadow-2xl hover:-translate-y-0.5 hover:bg-gray-50"
              >
                Shop Now
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/50 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white"
              >
                Consult Doctor
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </Link>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-md flex-shrink-0 lg:max-w-lg"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <img src={IMG.heroDoctor} alt="" className="w-full object-contain object-right drop-shadow-2xl" />
              </motion.div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 rounded-2xl bg-white/95 backdrop-blur-md border border-primary-200 p-4 shadow-glow"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg">
                    35%
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">OFF</p>
                    <p className="text-xs text-gray-600">First Order</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Three horizontal promo banners with green theme */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to="/shop" className="group flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-gray-200/50 bg-white/80 backdrop-blur-sm p-6 shadow-lg shadow-gray-200/50 transition-all hover:shadow-xl hover:-translate-y-1 hover:shadow-primary-500/20">
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-500">Big Sale</p>
                <p className="mt-1 text-2xl font-bold text-gray-900">Get An Extra</p>
                <p className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">20% Off</p>
                <p className="mt-2 text-sm text-gray-600">Discount on the entire store on Doctor&apos;s Day!</p>
              </div>
              <img src={IMG.doctorMale} alt="" className="h-32 w-32 object-contain object-right md:h-40 md:w-40" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link to="/shop" className="flex flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 p-6 text-white shadow-xl shadow-primary-500/30 transition-all hover:shadow-2xl hover:-translate-y-1 hover:shadow-primary-500/50">
              <p className="text-sm opacity-90">Get 30% off all types of functional foods on your first purchase.</p>
              <p className="mt-4 text-4xl font-bold">30%</p>
              <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-primary-600 shadow-lg">
                Shop Now <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Link to="/shop" className="flex flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 p-6 text-white shadow-xl shadow-primary-500/30 transition-all hover:shadow-2xl hover:-translate-y-1 hover:shadow-primary-500/50">
              <p className="text-sm opacity-90">50% discount for COVID support equipment.</p>
              <p className="mt-4 text-4xl font-bold">60%</p>
              <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-primary-600 shadow-lg">
                Shop Now <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Feature Icons Row */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $50' },
            { icon: '🔒', title: 'Secure Payment', desc: '100% secure checkout' },
            { icon: '↩️', title: 'Easy Returns', desc: '30-day return policy' },
            { icon: '💬', title: '24/7 Support', desc: 'Dedicated support team' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="rounded-2xl border border-gray-200/50 bg-white/80 backdrop-blur-sm p-6 text-center shadow-lg shadow-gray-200/50 transition-all hover:shadow-xl hover:-translate-y-1 hover:shadow-primary-500/20"
            >
              <span className="text-4xl">{feature.icon}</span>
              <h3 className="mt-3 text-sm font-bold text-gray-900">{feature.title}</h3>
              <p className="mt-1 text-xs text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Two-column: main content + sidebar */}
      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Left column: Trending + Recommended */}
          <div className="space-y-12 lg:col-span-2">
            {/* Trending This Week */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Trending This Week</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {TRENDING_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTrendingTab(t.id)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${trendingTab === t.id ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30' : 'bg-white text-gray-600 hover:bg-primary-50 shadow-md shadow-gray-200/50'}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {trending.length === 0 ? (
                  <div className="col-span-2 flex items-center justify-center py-12">
                    <div className="flex flex-col items-center gap-4">
                      <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-200 border-t-primary-500"></div>
                      <p className="text-sm font-medium text-gray-500">Loading products…</p>
                    </div>
                  </div>
                ) : (
                  trending.map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="card-hover-lift group flex gap-4 overflow-hidden rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm p-4 shadow-xl shadow-gray-200/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/10"
                    >
                      <Link to={`/medicine/${m.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 ring-1 ring-gray-200/50 transition group-hover:ring-primary-400/50">
                        {m.imageUrl ? <img src={m.imageUrl} alt={m.name} className="h-full w-full object-cover transition group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-2xl text-gray-300">💊</div>}
                      </Link>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{m.category || 'Medicine'}</p>
                        <Link to={`/medicine/${m.id}`} className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900 transition group-hover:text-primary-600">{m.name}</Link>
                        <p className="mt-2 font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">${Number(m.price || 0).toFixed(2)}</p>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            {/* Recommended For You + inline vertical banner */}
            <div className="flex flex-col gap-8 md:flex-row">
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Recommended For You</h2>
                  <Link to="/shop" className="text-sm font-semibold text-gray-600 hover:text-primary-600 transition-colors">VIEW ALL →</Link>
                </div>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {recommended.length === 0 ? (
                    <div className="col-span-2 flex items-center justify-center py-8">
                      <div className="flex flex-col items-center gap-4">
                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-500"></div>
                        <p className="text-sm font-medium text-gray-500">Loading…</p>
                      </div>
                    </div>
                  ) : (
                    recommended.map((m) => (
                      <motion.div
                        key={m.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="card-hover-lift group flex gap-3 rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm p-4 shadow-xl shadow-gray-200/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/10"
                      >
                        <Link to={`/medicine/${m.id}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 ring-1 ring-gray-200/50 transition group-hover:ring-primary-400/50">
                          {m.imageUrl ? <img src={m.imageUrl} alt={m.name} className="h-full w-full object-cover transition group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-xl text-gray-300">💊</div>}
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link to={`/medicine/${m.id}`} className="line-clamp-2 text-sm font-semibold text-gray-900 transition group-hover:text-primary-600">{m.name}</Link>
                          <p className="mt-1.5 font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">${Number(m.price || 0).toFixed(2)}</p>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Link to="/shop" className="banner-hover-scale flex w-full shrink-0 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 p-6 text-white shadow-xl shadow-primary-500/30 md:w-64">
                  <div>
                    <p className="text-2xl font-bold">Get An Extra 20% Off</p>
                    <p className="mt-2 text-sm opacity-95">This Only This Week!</p>
                  </div>
                  <img src={IMG.detox} alt="" className="mt-4 h-24 w-full object-contain object-left" />
                  <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-white/20 backdrop-blur-sm px-4 py-2.5 text-sm font-semibold shadow-lg">Buy Now →</span>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Right sidebar */}
          <aside className="space-y-8 lg:col-span-1">
            {/* Mini hero */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <Link to="/shop" className="banner-hover-scale block overflow-hidden rounded-2xl bg-gradient-to-br from-primary-700 to-primary-800 p-6 text-white shadow-xl shadow-primary-500/30">
                <p className="text-sm font-semibold opacity-90">35% Off Medicine Order</p>
                <img src={IMG.heroDoctor} alt="" className="mt-4 h-40 w-full object-contain object-right drop-shadow-lg" />
              </Link>
            </motion.div>
            {/* 3 small promo squares */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="grid grid-cols-3 gap-3"
            >
              <Link to="/shop" className="card-hover-lift overflow-hidden rounded-xl bg-white/80 backdrop-blur-sm p-4 shadow-lg shadow-gray-200/50"><p className="text-xs font-bold text-gray-600">20% Off</p></Link>
              <Link to="/shop" className="card-hover-lift overflow-hidden rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 p-4 text-center text-white shadow-lg shadow-primary-500/30"><p className="text-sm font-bold">30%</p></Link>
              <Link to="/shop" className="card-hover-lift overflow-hidden rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 p-4 text-center text-white shadow-lg shadow-primary-500/30"><p className="text-sm font-bold">60%</p></Link>
            </motion.div>
            {/* Trending list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <h3 className="text-base font-bold text-gray-900 tracking-tight">Trending This Week</h3>
              <ul className="mt-4 space-y-3">
                {sidebarTrending.slice(0, 4).map((m) => (
                  <li key={m.id} className="card-hover-lift flex gap-3 rounded-xl border border-gray-200/50 bg-white/80 backdrop-blur-sm p-3 shadow-lg shadow-gray-200/50">
                    <Link to={`/medicine/${m.id}`} className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-gray-200">
                      {m.imageUrl ? <img src={m.imageUrl} alt="" className="h-full w-full object-cover" /> : <span className="flex h-full items-center justify-center text-xl">💊</span>}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link to={`/medicine/${m.id}`} className="line-clamp-1 text-xs font-semibold text-gray-900 hover:text-primary-600">{m.name}</Link>
                      <p className="text-xs font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">${Number(m.price || 0).toFixed(2)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
            {/* Recommended list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <h3 className="text-base font-bold text-gray-900 tracking-tight">Recommended For You</h3>
              <ul className="mt-4 space-y-3">
                {sidebarRecommended.slice(0, 4).map((m) => (
                  <li key={m.id} className="card-hover-lift flex gap-3 rounded-xl border border-gray-200/50 bg-white/80 backdrop-blur-sm p-3 shadow-lg shadow-gray-200/50">
                    <Link to={`/medicine/${m.id}`} className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-gray-200">
                      {m.imageUrl ? <img src={m.imageUrl} alt="" className="h-full w-full object-cover" /> : <span className="flex h-full items-center justify-center text-xl">💊</span>}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link to={`/medicine/${m.id}`} className="line-clamp-1 text-xs font-semibold text-gray-900 hover:text-primary-600">{m.name}</Link>
                      <p className="text-xs font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">${Number(m.price || 0).toFixed(2)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
            {/* Popular Right Now - 12 product grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">Popular Right Now</h3>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {popular.length === 0 ? (
                  <div className="col-span-2 flex items-center justify-center py-8">
                    <div className="flex flex-col items-center gap-4">
                      <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-500"></div>
                      <p className="text-sm font-medium text-gray-500">Loading…</p>
                    </div>
                  </div>
                ) : (
                  popular.map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="card-hover-lift group overflow-hidden rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm shadow-xl shadow-gray-200/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/10"
                    >
                      <Link to={`/medicine/${m.id}`} className="block h-32 w-full bg-gradient-to-br from-gray-50 to-gray-100 ring-1 ring-gray-200/50 transition group-hover:ring-primary-400/50">
                        {m.imageUrl ? <img src={m.imageUrl} alt={m.name} className="h-full w-full object-cover transition group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-2xl text-gray-300">💊</div>}
                      </Link>
                      <div className="p-3">
                        <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wide">{m.category || 'Medicine'}</p>
                        <Link to={`/medicine/${m.id}`} className="line-clamp-2 text-xs font-semibold text-gray-900 transition group-hover:text-primary-600">{m.name}</Link>
                        <p className="mt-1 text-sm font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">${Number(m.price || 0).toFixed(2)}</p>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
            {/* Weekend Sale banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <Link to="/shop" className="banner-hover-scale flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-primary-200/50 bg-gradient-to-r from-primary-50 to-secondary-50 p-5 shadow-lg shadow-gray-200/50">
                <div>
                  <p className="text-lg font-bold text-gray-900">Weekend</p>
                  <p className="text-sm text-gray-700">Save 50% Off Pathway Health</p>
                </div>
                <span className="rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/30">Shop Now →</span>
              </Link>
            </motion.div>
            {/* Brand logos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
              className="flex flex-wrap items-center justify-center gap-8 rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-lg shadow-gray-200/50"
            >
              <span className="text-sm font-bold text-gray-500">Moving Medicine</span>
              <span className="text-sm font-bold text-gray-400">Partners</span>
            </motion.div>
            {/* Latest News */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.4 }}
            >
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">The Latest News</h3>
              <ul className="mt-5 space-y-4">
                {[
                  { title: 'The Future Of Pharmacies: New Trends', desc: 'Discover how digital health is changing pharmacy.' },
                  { title: 'Essential Health Tips From Your Pharmacy', desc: 'Expert advice for everyday wellness.' },
                  { title: 'Managing Chronic Conditions With Medicine', desc: 'Support and guidance for long-term care.' },
                ].map((post, i) => (
                  <li key={i} className="card-hover-lift rounded-2xl border border-gray-200/50 bg-white/80 backdrop-blur-sm p-5 shadow-lg shadow-gray-200/50">
                    <p className="font-semibold text-gray-900">{post.title}</p>
                    <p className="mt-2 text-sm text-gray-600">{post.desc}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </aside>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight text-center">Browse by Category</h2>
          <p className="mt-4 text-center text-gray-600">Find medicines by category</p>
        </motion.div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: 'Prescription Medicine', icon: '💊', count: '500+', color: 'from-primary-500 to-primary-600' },
            { name: 'Vitamins & Supplements', icon: '🌿', count: '300+', color: 'from-primary-400 to-primary-500' },
            { name: 'Personal Care', icon: '🧴', count: '200+', color: 'from-primary-500 to-primary-600' },
            { name: 'Baby Care', icon: '👶', count: '150+', color: 'from-primary-400 to-primary-500' },
            { name: 'First Aid', icon: '🩹', count: '100+', color: 'from-primary-500 to-primary-600' },
            { name: 'Diabetes Care', icon: '💉', count: '80+', color: 'from-primary-400 to-primary-500' },
            { name: 'Skin Care', icon: '✨', count: '250+', color: 'from-primary-500 to-primary-600' },
            { name: 'Medical Devices', icon: '🏥', count: '120+', color: 'from-primary-400 to-primary-500' },
          ].map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.05 * i }}
            >
              <Link to="/shop" className="group block overflow-hidden rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm p-6 shadow-xl shadow-gray-200/50 transition-all hover:shadow-2xl hover:shadow-primary-500/10 hover:-translate-y-1">
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center text-3xl shadow-lg shadow-primary-500/30 transition group-hover:scale-110`}>
                  {category.icon}
                </div>
                <h3 className="mt-4 text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition">{category.name}</h3>
                <p className="mt-1 text-xs text-gray-500">{category.count} Products</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight text-center">What Our Customers Say</h2>
          <p className="mt-4 text-center text-gray-600">Trusted by thousands of satisfied customers</p>
        </motion.div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: 'Sarah Johnson', role: 'Verified Buyer', text: 'Excellent service and fast delivery. The medicines are always authentic and well-packaged.', rating: 5 },
            { name: 'Michael Chen', role: 'Regular Customer', text: 'Best online pharmacy I have used. Great prices and amazing customer support team.', rating: 5 },
            { name: 'Emily Davis', role: 'New Customer', text: 'First time ordering and I am impressed! Will definitely be ordering again.', rating: 5 },
          ].map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm p-6 shadow-xl shadow-gray-200/50 transition-all hover:shadow-2xl hover:shadow-primary-500/10"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <span key={j} className="text-primary-500">⭐</span>
                ))}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">"{testimonial.text}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
