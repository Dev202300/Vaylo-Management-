import { useState, useEffect, useCallback } from "react"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import logo from "@/assets/logoipsum-417.svg"
import FinancialOverviewSection from "@/components/FinancialOverviewSection"
import ExclusiveUpdatesSection from "@/components/ExclusiveUpdatesSection"
import FooterSection from "@/components/FooterSection"
import PowerfulFeaturesSection from "@/components/PowerfulFeaturesSection"
import PricingSection from "@/components/PricingSection"
import ReduceWaitSection from "@/components/ReduceWaitSection"
import AuthPage from "@/components/AuthPage"

import { fadeUp, stagger } from "@/lib/animations"
import { cn } from "@/lib/utils"

// ─── DATA ───

const NAV_ITEMS = [
  { label: "Home", id: null },
  { label: "About", id: "about" },
  { label: "Features", id: "features" },
  { label: "Pricing", id: "pricing" },
  { label: "Article", id: "article" },
]

const STATS = [
  { label: "Revenue", value: "$128.4K", delta: "+24%" },
  { label: "Customers", value: "4,892", delta: "+12%" },
  { label: "Conversion", value: "18.6%", delta: "+6.2%" },
]

// ─── HELPERS ───

const scrollToSection = (id) => {
  if (!id) {
    window.scrollTo({ top: 0, behavior: "smooth" })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  const offset = 80
  const top = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: "smooth" })
}

// ─── MINI-COMPONENTS (Local to optimize file length) ───

const BrandLogo = ({ isDark = false, onClick }) => (
  <button onClick={onClick} className="flex shrink-0 items-center gap-2 outline-none">
    <img src={logo} alt="Vaylo logo" className="h-7 w-auto md:h-8" />
    <span className={cn("text-xl font-semibold tracking-wide sm:text-2xl", isDark ? "text-white" : "text-[#14142a]")}>
      Vaylo
    </span>
  </button>
)

const NavLink = ({ label, id, isActive, isSticky, onClick }) => (
  <button
    onClick={() => onClick(id)}
    className={cn(
      "rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 lg:px-6",
      isActive
        ? (isSticky ? "bg-[#2f32ed] text-white shadow-sm" : "bg-white text-[#12142e] shadow-sm")
        : (isSticky ? "text-[#3a3a4a] hover:bg-[#f0f0f8] hover:text-[#14142a]" : "text-white/80 hover:bg-white/15 hover:text-white")
    )}
  >
    {label}
  </button>
)

const AuthButtons = ({ isSticky, onSignIn, onSignUp }) => (
  <div className="flex items-center gap-2">
    <button
      onClick={onSignIn}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm font-medium transition md:px-5 lg:px-8 lg:py-3 lg:text-base",
        isSticky ? "border-[#d0d0e0] text-[#3a3a4a] hover:bg-[#f0f0f8]" : "border-white/20 bg-white/5 text-white hover:bg-white/10"
      )}
    >
      Sign In
    </button>
    <button
      onClick={onSignUp}
      className={cn(
        "rounded-full px-4 py-1.5 text-sm font-medium transition md:px-5 lg:px-8 lg:py-3 lg:text-base",
        isSticky ? "bg-[#2f32ed] text-white hover:bg-[#2426c0]" : "bg-white text-[#12142e] hover:bg-white/90"
      )}
    >
      Sign Up
    </button>
  </div>
)

// ─── MAIN APP ───

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [stickyMenuOpen, setStickyMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(null)
  const [scrolled, setScrolled] = useState(() => typeof window !== "undefined" && window.scrollY > 500)
  const [auth, setAuth] = useState({ isOpen: false, mode: "signin" })

  const handleAuth = (mode) => {
    setAuth({ isOpen: true, mode })
    setMobileMenuOpen(false)
    setStickyMenuOpen(false)
  }

  const handleNav = (id) => {
    scrollToSection(id)
    setMobileMenuOpen(false)
    setStickyMenuOpen(false)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.25 }
    )

    NAV_ITEMS.forEach(({ id }) => {
      if (id) {
        const el = document.getElementById(id)
        if (el) observer.observe(el)
      }
    })

    const onScroll = () => {
      setScrolled(window.scrollY > 400)
      if (window.scrollY < 200) setActiveSection(null)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <main className="min-h-screen bg-[#04075e] text-white selection:bg-[#2f32ed] selection:text-white">

      {/* ── STICKY NAVBAR ── */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            className="fixed inset-x-0 top-0 z-50 hidden justify-center px-4 pt-4 lg:flex"
            initial={{ opacity: 0, y: -80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -80 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-full max-w-6xl">
              <div className="flex items-center justify-between rounded-2xl border border-black/8 bg-white/85 p-2 shadow-xl backdrop-blur-xl">
                {/* Left: Logo */}
                <div className="flex flex-1 justify-start pl-2">
                  <BrandLogo onClick={() => handleNav(null)} />
                </div>

                {/* Center: Links */}
                <nav className="hidden items-center gap-1 md:flex">
                  {NAV_ITEMS.map((item) => (
                    <NavLink key={item.label} {...item} isActive={activeSection === item.id} isSticky onClick={handleNav} />
                  ))}
                </nav>

                {/* Right: Actions */}
                <div className="flex flex-1 justify-end pr-2 font-medium">
                  <div className="hidden md:block">
                    <AuthButtons isSticky onSignIn={() => handleAuth("signin")} onSignUp={() => handleAuth("signup")} />
                  </div>

                  <button
                    onClick={() => setStickyMenuOpen(!stickyMenuOpen)}
                    className="flex items-center justify-center rounded-full border border-[#d0d0e0] p-1.5 text-[#14142a] transition hover:bg-[#f0f0f8] md:hidden"
                    aria-label="Toggle navigation"
                  >
                    {stickyMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HERO SECTION ── */}
      <div className="relative isolate min-h-screen overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#2d22a8_0%,#090a84_35%,#04075e_70%,#020343_100%)]">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05),transparent_28%,transparent_72%,rgba(255,255,255,0.05))]" />
        <div className="absolute -left-24 top-36 h-72 w-72 rounded-full bg-[#5160ff]/30 blur-3xl opacity-50" />
        <div className="absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-[#7a4dff]/20 blur-3xl opacity-50" />

        <section className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-10 pt-4 sm:px-6 md:px-8 lg:px-10">

          {/* Main Header */}
          <motion.header
            className="flex items-center justify-between"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Left: Logo */}
            <div className="flex flex-1 justify-start">
              <BrandLogo isDark onClick={() => handleNav(null)} />
            </div>

            {/* Center: Nav (Desktop) */}
            <nav className="hidden items-center rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur-md md:flex">
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.label} {...item} isActive={activeSection === item.id} onClick={handleNav} />
              ))}
            </nav>

            {/* Right: Actions */}
            <div className="flex flex-1 justify-end">
              <div className="hidden md:block">
                <AuthButtons onSignIn={() => handleAuth("signin")} onSignUp={() => handleAuth("signup")} />
              </div>

              <button
                className="flex items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </motion.header>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                className="mt-4 flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl md:hidden"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {NAV_ITEMS.map(({ label, id }) => (
                  <button
                    key={label}
                    onClick={() => handleNav(id)}
                    className={cn(
                      "w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition",
                      activeSection === id ? "bg-white text-[#12142e] font-semibold" : "text-white/85 hover:bg-white/10"
                    )}
                  >
                    {label}
                  </button>
                ))}
                <div className="mt-2 flex gap-2 border-t border-white/10 pt-3">
                  <button onClick={() => handleAuth("signin")} className="flex-1 rounded-full border border-white/20 bg-white/5 py-2 text-sm font-medium">Sign In</button>
                  <button onClick={() => handleAuth("signup")} className="flex-1 rounded-full bg-white py-2 text-sm font-bold text-[#12142e]">Sign Up</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hero Content */}
          <div className="relative mt-8 flex flex-1 flex-col items-center text-center sm:mt-12 md:mt-20">
            <motion.h1
              className="w-full max-w-4xl px-2 text-4xl font-bold leading-[1.1] text-white sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              Track Sales,
              <br />
              Manage Customers,
              <br />
              <span className="text-white/60">Grow Faster</span>
            </motion.h1>

            <motion.div
              className="relative mt-10 w-full max-w-sm sm:max-w-xl md:mt-14 md:max-w-4xl lg:max-w-6xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            >
              {/* Dashboard Mockup */}
              <div className="mx-auto rounded-[24px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-2xl sm:rounded-[40px] sm:p-6 md:p-8">

                {/* Stats */}
                <motion.div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6" variants={stagger} initial="hidden" animate="visible">
                  {STATS.map((item) => (
                    <motion.div key={item.label} variants={fadeUp} className="rounded-xl border border-white/10 bg-white/5 p-3 text-left sm:p-5">
                      <p className="text-[10px] uppercase tracking-wider text-white/50 sm:text-xs">{item.label}</p>
                      <p className="mt-1 text-base font-bold sm:text-2xl md:text-3xl lg:text-4xl">{item.value}</p>
                      <p className="mt-1 text-[9px] font-medium text-emerald-400 sm:text-xs">{item.delta} this month</p>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Chart */}
                <div className="mt-4 rounded-2xl border border-white/10 bg-[#0b0f6b]/40 p-4 sm:mt-6 sm:p-8">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="text-left">
                      <p className="text-[10px] uppercase text-white/40">Analytics</p>
                      <p className="text-sm font-bold sm:text-xl">Weekly Performance</p>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-bold text-emerald-500 sm:text-xs">LIVE</span>
                  </div>
                  <div className="flex h-24 items-end gap-1.5 sm:h-40 md:h-52">
                    {[44, 62, 48, 80, 66, 90, 72].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t-lg bg-gradient-to-t from-[#5362ff] to-[#a9b0ff]"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Badges */}
              <motion.div className="absolute -left-10 top-20 hidden rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-left backdrop-blur-md lg:block shadow-xl" animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                <p className="text-[10px] uppercase text-white/40">Top Product</p>
                <p className="text-sm font-bold">Enterprise Suite</p>
              </motion.div>
              <motion.div className="absolute -right-8 bottom-32 hidden rounded-2xl border border-white/10 bg-white/95 px-5 py-4 text-left text-slate-800 shadow-2xl lg:block" animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity }}>
                <p className="text-[10px] uppercase text-slate-400">Paid Today</p>
                <p className="text-xl font-black">+$2,450.00</p>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* ── PAGE CONTENT ── */}
      <PowerfulFeaturesSection />
      <ReduceWaitSection />
      <FinancialOverviewSection />
      <PricingSection />
      <ExclusiveUpdatesSection />
      <FooterSection />

      <AuthPage
        isOpen={auth.isOpen}
        onClose={() => setAuth({ ...auth, isOpen: false })}
        initialMode={auth.mode}
      />
    </main>
  )
}

export default App
