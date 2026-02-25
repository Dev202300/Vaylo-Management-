import { motion } from "framer-motion"
import { fadeUp, fadeLeft, fadeRight, fadeIn, stagger, scaleIn, viewportOnce } from "@/lib/animations"

const payments = [
  { name: "Payment from #Order8827", amount: "$25.5", time: "Sat, 31 May 2025 · 10:44 AM" },
  { name: "Payment from #Order8827", amount: "$25.5", time: "Sat, 31 May 2025 · 10:44 AM" },
  { name: "Payment from #Order8827", amount: "$25.5", time: "Sat, 31 May 2025 · 10:44 AM" },
]

const categories = [
  "Fresh Product", "Dairy & Eggs", "Meat & Seafood",
  "Fresh Product", "Dairy & Eggs", "Meat & Seafood",
  "Fresh Product", "Dairy & Eggs", "Meat & Seafood",
]

export default function FinancialOverviewSection() {
  return (
    <section className="bg-[#f3f3f5] px-4 py-14 text-[#191922] sm:px-6 md:px-8 md:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto w-full max-w-[1280px]">

        {/* Header */}
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl">
            Financial Overview &amp; Transaction Activity
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#767685] md:mt-4 md:text-base">
            Get a complete picture of your business performance, monitor overall financial health while easily reviewing
            every transaction in one organized view.
          </p>
        </motion.div>

        {/* Hero image */}
        <motion.div
          className="relative mt-8 overflow-hidden rounded-[20px] md:mt-10 md:rounded-[28px] lg:rounded-[34px]"
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <img
            src="https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1600&q=80"
            alt="Contactless payment"
            className="h-[280px] w-full object-cover sm:h-[340px] md:h-[400px] lg:h-[470px]"
          />

          {/* Financial Health card */}
          <motion.div
            className="absolute right-3 top-3 w-[160px] rounded-xl bg-white/95 p-2.5 shadow-xl sm:right-4 sm:top-4 sm:w-[190px] md:right-6 md:top-6 md:w-[220px] md:rounded-2xl md:p-3.5 lg:right-8 lg:top-8 lg:w-[250px] lg:p-4"
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <h3 className="text-[11px] font-semibold text-[#181826] md:text-xs lg:text-sm">Financial Health</h3>
            <p className="mt-1 text-[9px] text-[#6c6c7a] md:text-[10px] lg:text-xs">Your Financial Status: Excellent! Keep up the smart habits.</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#e6e6eb]">
              <motion.div
                className="h-full rounded-full bg-[#1cb35a]"
                initial={{ width: 0 }}
                whileInView={{ width: "72%" }}
                viewport={viewportOnce}
                transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
              />
            </div>
            <span className="mt-1.5 inline-block rounded-full bg-[#e9faef] px-2 py-0.5 text-[9px] font-semibold text-[#1c9c50] md:mt-2 md:text-[10px] lg:text-xs">
              Saved 20%
            </span>
          </motion.div>

          {/* Transaction History card */}
          <motion.div
            className="absolute bottom-3 left-3 w-[200px] rounded-xl bg-white/95 p-2.5 shadow-xl sm:bottom-4 sm:left-4 sm:w-[230px] md:bottom-6 md:left-6 md:w-[270px] md:rounded-2xl md:p-3.5 lg:bottom-8 lg:left-8 lg:w-[340px] lg:p-4"
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-[11px] font-semibold text-[#181826] md:text-xs lg:text-sm">Transaction History</h3>
              <span className="text-sm leading-none text-[#6c6c7a]">...</span>
            </div>
            <div className="space-y-1.5">
              {payments.map((payment, idx) => (
                <div key={idx} className="flex items-center justify-between rounded-lg bg-[#f5f5f8] p-1.5 md:rounded-xl md:p-2">
                  <div>
                    <p className="text-[8px] font-semibold text-[#1a1a26] md:text-[9px] lg:text-xs">{payment.name}</p>
                    <p className="text-[7px] text-[#8a8a98] md:text-[8px] lg:text-[10px]">{payment.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] font-semibold text-[#1a1a26] md:text-[9px] lg:text-xs">{payment.amount}</p>
                    <p className="text-[7px] font-semibold text-[#1ca154] md:text-[8px] lg:text-[10px]">Successful</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bento */}
        <motion.div
          className="mt-6 grid gap-5 md:grid-cols-2 md:gap-6"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.article variants={fadeLeft} className="rounded-[20px] bg-[#ececef] p-5 md:rounded-[24px] md:p-6 lg:rounded-[28px] lg:p-8">
            <motion.div
              className="grid grid-cols-3 gap-2"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {categories.map((item, idx) => (
                <motion.div key={idx} variants={scaleIn} className="rounded-lg bg-white p-2 md:rounded-xl md:p-2.5 lg:p-3">
                  <p className="text-[10px] font-semibold text-[#1a1a26] md:text-xs lg:text-sm">{item}</p>
                  <p className="mt-0.5 text-[9px] text-[#8a8a98] md:text-[10px] lg:text-xs">Fruits, vegetables, herbs</p>
                </motion.div>
              ))}
            </motion.div>
            <h3 className="mt-5 text-2xl font-semibold md:mt-6 md:text-3xl lg:text-4xl">Enhanced Guest Satisfaction</h3>
            <p className="mt-2 text-sm text-[#7a7a88] md:mt-3 md:text-base">
              Store customer data and history to personalize marketing efforts and improve retention rates.
            </p>
          </motion.article>

          <motion.article variants={fadeRight} className="rounded-[20px] bg-[#ececef] p-5 md:rounded-[24px] md:p-6 lg:rounded-[28px] lg:p-8">
            <div className="rounded-xl bg-white p-3 shadow-sm md:rounded-2xl md:p-4">
              <h3 className="text-sm font-semibold text-[#1a1a26]">Order Summary</h3>
              <p className="mt-0.5 text-[10px] text-[#8a8a98] md:text-[11px]">Order ID #8886PE</p>
              <div className="mt-3 space-y-1.5 text-xs md:mt-4 md:space-y-2 md:text-sm">
                <div className="flex justify-between text-[#666674]"><span>Items</span><span>3 Products</span></div>
                <div className="flex justify-between text-[#666674]"><span>Subtotal</span><span>$820.00</span></div>
                <div className="flex justify-between text-[#d64545]"><span>Discount</span><span>-$20.00</span></div>
                <div className="flex justify-between text-[#1ba955]"><span>Tax (10%)</span><span>$38.20</span></div>
              </div>
              <div className="mt-3 border-t border-[#ececf2] pt-2.5 md:mt-4 md:pt-3">
                <div className="flex justify-between text-sm font-semibold text-[#191922] md:text-base">
                  <span>Total</span><span>$982.00</span>
                </div>
              </div>
              <p className="mt-3 text-xs font-semibold text-[#1a1a26] md:mt-4 md:text-sm">Payment Method</p>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5 md:mt-2 md:gap-2">
                <button className="rounded-lg bg-[#efefff] px-1 py-1.5 text-[10px] font-semibold text-[#2f32ed] md:rounded-xl md:px-2 md:py-2 md:text-xs">Cash</button>
                <button className="rounded-lg bg-[#efefff] px-1 py-1.5 text-[10px] font-semibold text-[#2f32ed] md:rounded-xl md:px-2 md:py-2 md:text-xs">QR Code</button>
                <button className="rounded-lg bg-[#efefff] px-1 py-1.5 text-[10px] font-semibold text-[#2f32ed] md:rounded-xl md:px-2 md:py-2 md:text-xs">Credit Card</button>
              </div>
            </div>
            <h3 className="mt-5 text-2xl font-semibold md:mt-6 md:text-3xl lg:text-4xl">Enhanced Guest Satisfaction</h3>
            <p className="mt-2 text-sm text-[#7a7a88] md:mt-3 md:text-base">
              Store customer data and history to personalize marketing efforts and improve retention rates.
            </p>
          </motion.article>
        </motion.div>

      </div>
    </section>
  )
}
