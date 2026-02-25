import { motion } from "framer-motion"
import { Contact, CreditCard, Landmark, Wallet } from "lucide-react"
import { fadeUp, fadeLeft, fadeRight, fadeIn, stagger, scaleIn, viewportOnce } from "@/lib/animations"

function Metric({ label, amount, delta }) {
  return (
    <motion.div variants={fadeUp} className="rounded-xl border border-[#e9e9ef] bg-white px-3 py-2">
      <p className="text-[10px] text-[#8f8f9f] md:text-[11px]">{label}</p>
      <div className="flex items-center justify-between gap-1">
        <p className="text-sm font-semibold text-[#1d1d24] md:text-base">{amount}</p>
        <span className="rounded-full bg-[#e8faed] px-1.5 py-0.5 text-[10px] font-medium text-[#2fa45e]">{delta}</span>
      </div>
    </motion.div>
  )
}

function Chip({ name, icon: Icon }) {
  return (
    <motion.div variants={scaleIn} className="rounded-xl bg-white p-2.5 md:p-3">
      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#2f32ed] text-white md:h-9 md:w-9">
        <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" />
      </div>
      <p className="text-xs font-medium text-[#1d1d24] md:text-sm">{name}</p>
    </motion.div>
  )
}

export default function PowerfulFeaturesSection() {
  return (
    <section id="features" className="bg-[#f3f3f5] px-4 py-14 text-[#15151c] sm:px-6 md:px-8 md:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto w-full max-w-[1280px]">

        {/* Section header */}
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl">
            Powerful Features To Grow Your Business
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#6b6b78] md:mt-4 md:text-base">
            Boost productivity and streamline operations with intelligent tools designed for modern retail and sales teams.
          </p>
        </motion.div>

        {/* Sales overview bento */}
        <motion.div
          className="mt-8 rounded-[24px] bg-[#ececf9] p-4 sm:p-6 md:mt-10 md:rounded-[28px] md:p-7 lg:mt-12 lg:rounded-[32px] lg:p-10"
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="grid gap-6 md:gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">

            <motion.div
              className="text-center lg:text-left"
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-[#3436d7] md:text-sm">Sales Overview</p>
              <h3 className="mt-2 text-xl font-semibold leading-tight sm:text-2xl md:text-3xl md:mt-3 lg:text-4xl xl:text-5xl">
                Track Sales Performance With Real-Time Overview
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[#6b6b78] md:text-base lg:mx-0">
                Stay on top of your business with real-time insights into sales performance, top-selling items, revenue
                trends, and transaction history all presented in a clear, actionable dashboard.
              </p>
              <button className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#161622] shadow-sm transition hover:shadow-md md:mt-8 md:px-7 md:py-3 md:text-base">
                Learn More
              </button>
            </motion.div>

            <motion.div
              className="rounded-[20px] bg-white p-4 shadow-sm md:rounded-[24px] md:p-5 lg:p-6"
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <div className="mb-3 flex items-start justify-between">
                <p className="text-lg font-semibold text-[#1c1c24] md:text-xl lg:text-2xl">Sales Overview</p>
                <p className="text-xl">...</p>
              </div>
              <div className="mb-3 flex items-center gap-3 rounded-2xl bg-[#f4f4fb] p-2.5 md:p-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2f32ed] text-white md:h-10 md:w-10">
                  <Landmark className="h-4 w-4 md:h-5 md:w-5" />
                </div>
                <p className="text-xs text-[#404052] md:text-sm">Gain insights into sales trends and make smarter decisions.</p>
              </div>
              <motion.div
                className="grid grid-cols-2 gap-2 md:gap-3"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <Metric label="Total Profit" amount="$180,000" delta="+2.9%" />
                <Metric label="Total Revenue" amount="$250,000" delta="+3.0%" />
                <Metric label="Total Customer" amount="$890,000" delta="+6.7%" />
                <Metric label="Total Sales" amount="$320,000" delta="+4.9%" />
              </motion.div>
              <div className="mt-4 flex justify-end gap-2 md:gap-3">
                <button className="rounded-full border border-[#d8d8e3] px-4 py-1.5 text-xs transition hover:bg-[#f0f0f5] md:px-6 md:py-2 md:text-sm">Cancel</button>
                <button className="rounded-full bg-[#14141b] px-4 py-1.5 text-xs text-white transition hover:bg-[#2a2a38] md:px-6 md:py-2 md:text-sm">Download</button>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom 3-card bento */}
        <motion.div
          className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={scaleIn} className="min-h-[260px] overflow-hidden rounded-[20px] md:min-h-[300px] md:rounded-[24px]">
            <img
              src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=900&q=80"
              alt="Contactless payment terminal"
              className="h-full w-full object-cover transition duration-500 hover:scale-105"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="rounded-[20px] bg-[#ececf9] p-5 md:rounded-[24px] md:p-6 lg:p-8">
            <h3 className="text-xl font-semibold leading-tight md:text-2xl lg:text-3xl xl:text-4xl">Built-In Contactless Chip Payments</h3>
            <motion.div
              className="mt-5 grid grid-cols-2 gap-2 md:mt-6 md:gap-3"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <Chip name="Contactless" icon={Contact} />
              <Chip name="Chip" icon={CreditCard} />
              <Chip name="Cash App Pay" icon={Wallet} />
              <Chip name="Magstripe" icon={Landmark} />
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp} className="rounded-[20px] bg-[#f1f1f4] p-5 md:col-span-2 md:rounded-[24px] md:p-6 lg:col-span-1 lg:p-8">
            <h3 className="text-xl font-semibold leading-tight md:text-2xl lg:text-3xl xl:text-4xl">Customize Your Setup</h3>
            <p className="mt-3 text-sm text-[#747482] md:text-base">
              Secure your hardware and let customers check out more easily with integrated third-party accessories.
            </p>
            <div className="mt-6 h-40 overflow-hidden rounded-2xl border border-[#d8d8e3] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:mt-8 md:h-52 md:rounded-3xl lg:h-48">
              <img
                src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=900&q=80"
                alt="Point of sale setup"
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
