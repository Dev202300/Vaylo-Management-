import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { fadeUp, fadeLeft, fadeRight, stagger, scaleIn, viewportOnce } from "@/lib/animations"

const features = [
  "All Starter features",
  "QRIS & e-wallet integration",
  "Staff accounts (up to 5)",
  "Advanced sales analytics",
  "Printer & barcode scanner support",
]

const plans = [
  { name: "Starter POS", price: "$49", period: "/Month" },
  { name: "Professional POS", price: "$99", period: "/Month" },
  { name: "Enterprise POS", price: "$199", period: "/Month" },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-[#f3f3f5] px-4 py-14 text-[#17171f] sm:px-6 md:px-8 md:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto w-full max-w-[1280px]">

        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl">
            Flexible Pricing Built For Business Growth
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#7a7a88] md:mt-4 md:text-base">
            Get a complete picture of your business performance, monitor overall financial health while easily reviewing
            every transaction in one organized view.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 rounded-[18px] bg-[#e9e9ea] p-3 sm:mt-10 sm:rounded-[20px] sm:p-4 md:grid-cols-[1fr_1.1fr] md:rounded-[22px] md:gap-5 md:p-5 lg:rounded-[24px] lg:gap-6 lg:p-6">

          <motion.article
            className="rounded-[14px] bg-white p-4 sm:rounded-[16px] sm:p-5 md:p-6 lg:rounded-[20px]"
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-xl font-semibold sm:text-2xl md:text-2xl lg:text-3xl">Professional POS</h3>
              <span className="shrink-0 rounded-full bg-[#2f32ed] px-2.5 py-1 text-[10px] font-semibold text-white md:px-3 md:text-xs">Popular</span>
            </div>
            <p className="mt-4 text-xs text-[#7a7a88] md:text-sm">Whats Include:</p>
            <motion.ul
              className="mt-2 space-y-2 md:space-y-2.5"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {features.map((feature) => (
                <motion.li key={feature} variants={fadeUp} className="flex items-center gap-2 text-xs text-[#242430] md:text-sm">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2f32ed] md:h-4 md:w-4" />
                  {feature}
                </motion.li>
              ))}
            </motion.ul>
            <button className="mt-6 w-full rounded-full bg-[#101018] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#2a2a38] md:mt-8 md:py-3 md:text-base">
              Get Started
            </button>
          </motion.article>

          <motion.div
            className="space-y-3"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {plans.map((plan) => (
              <motion.article
                key={plan.name}
                variants={fadeRight}
                className="flex items-center justify-between gap-3 rounded-[14px] bg-[#f2f2f3] px-4 py-4 sm:rounded-[16px] md:px-5 md:py-5 lg:rounded-[20px] lg:px-6"
              >
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wide text-[#8b8b99] md:text-xs">Plan</p>
                  <h4 className="truncate text-lg font-semibold md:text-xl lg:text-2xl xl:text-3xl">{plan.name}</h4>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-2xl font-semibold leading-none md:text-3xl lg:text-4xl xl:text-5xl">{plan.price}</p>
                  <p className="mt-1 text-xs text-[#7a7a88] md:text-sm">{plan.period}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
