import { motion } from "framer-motion"
import { fadeUp, fadeIn, stagger, scaleIn, viewportOnce } from "@/lib/animations"

const productLinks = ["Features", "Integrations", "AI Automation", "Pricing"]
const resourceLinks = ["About", "Blog", "Help Center", "FAQs"]
const legalLinks = ["Terms & Conditions", "Privacy Policy", "Cookie"]

function LinkColumn({ title, links }) {
  return (
    <motion.div variants={fadeUp}>
      <h3 className="text-base font-semibold text-[#202029] md:text-lg lg:text-2xl">{title}</h3>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="text-sm text-[#666676] transition hover:text-[#202029]">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function FooterSection() {
  return (
    <footer className="relative overflow-hidden bg-[#f3f3f5] px-4 pb-12 pt-12 text-[#1d1d25] sm:px-6 md:px-8 md:pb-14 md:pt-16 lg:px-10 lg:pt-20">
      <div className="mx-auto w-full max-w-[1280px]">

        <motion.div
          className="grid grid-cols-2 gap-8 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:gap-10"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeUp} className="col-span-2 md:col-span-1">
            <h2 className="text-3xl font-semibold md:text-3xl lg:text-4xl">Vaylo</h2>
            <p className="mt-3 max-w-xs text-sm text-[#70707f] md:text-sm lg:text-base">
              All-in-one POS solution designed to streamline sales, accept payments, and grow your business effortlessly.
            </p>
          </motion.div>

          <LinkColumn title="Product" links={productLinks} />
          <LinkColumn title="Resources" links={resourceLinks} />
          <LinkColumn title="Legal" links={legalLinks} />
        </motion.div>

        <motion.div
          className="mt-10 flex flex-col gap-3 border-t border-[#dfdfe6] pt-6 md:flex-row md:items-center md:justify-between"
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="text-xs text-[#5f5f6f] md:text-sm">© 2026 Vaylo. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-3 md:gap-5">
            {legalLinks.map((link) => (
              <a key={link} href="#" className="text-xs text-[#5f5f6f] transition hover:text-[#202029] md:text-sm">
                {link}
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Watermark */}
      <div className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 select-none text-center text-[100px] font-semibold leading-none text-[#dfe0f6] opacity-80 sm:text-[140px] md:text-[180px] lg:text-[240px] xl:text-[320px]">
        Vaylo
      </div>
    </footer>
  )
}
