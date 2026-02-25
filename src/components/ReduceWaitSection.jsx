import { Gauge, NotebookPen, ScanSearch, Users } from "lucide-react"
import { motion } from "framer-motion"
import { fadeUp, fadeLeft, fadeRight, stagger, scaleIn, viewportOnce } from "@/lib/animations"

const items = [
  {
    title: "Personalized Experience",
    description: "Deliver tailored interactions by understanding customer preferences and past behavior.",
    icon: Users,
  },
  {
    title: "Faster Order Taking",
    description: "Speed up service with streamlined ordering tools that reduce waiting time and keep operations smooth.",
    icon: Gauge,
    bullets: ["Improved Customer Satisfaction", "Higher Table Turnover", "Reduced Human Error"],
  },
  {
    title: "Improved Accuracy",
    description: "Ensure every order is recorded correctly with smart tracking and automation features.",
    icon: ScanSearch,
  },
  {
    title: "Enhanced Guest Satisfaction",
    description: "Store customer data and history to personalize marketing efforts and improve retention.",
    icon: NotebookPen,
  },
]

function FeatureCard({ item }) {
  const Icon = item.icon
  return (
    <motion.article
      variants={fadeUp}
      className="rounded-3xl border border-white/10 bg-white/20 p-4 backdrop-blur-sm sm:p-5 md:p-6"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white sm:h-11 sm:w-11">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
        <div>
          <h3 className="text-xl font-semibold leading-tight text-white sm:text-2xl">{item.title}</h3>
          <p className="mt-1.5 text-sm text-white/80 sm:text-base">{item.description}</p>
          {item.bullets ? (
            <ul className="mt-3 space-y-1.5 text-sm text-white/90 sm:text-base">
              {item.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-white/70 sm:h-2.5 sm:w-2.5" />
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}

function PhoneMockup() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "260px",
        aspectRatio: "260 / 540",
        borderRadius: "46px",
        background: "linear-gradient(160deg,#1c1c3a,#0d0d22)",
        border: "2px solid rgba(255,255,255,0.13)",
        boxShadow: "0 50px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)",
        padding: "10px",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: "10px", left: "50%", transform: "translateX(-50%)", width: "80px", height: "22px", background: "#0d0d22", borderRadius: "20px", zIndex: 20 }} />
      <div style={{ width: "100%", height: "100%", borderRadius: "38px", overflow: "hidden", background: "#11104a", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "14px 18px 0", display: "flex", justifyContent: "space-between", fontSize: "9px", color: "rgba(255,255,255,0.7)", flexShrink: 0 }}>
          <span>9:41</span><span>●●● ▶ 🔋</span>
        </div>
        <div style={{ padding: "10px 16px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexShrink: 0 }}>
          <div>
            <p style={{ fontSize: "9px", color: "rgba(255,255,255,0.55)", margin: 0 }}>Welcome Back!</p>
            <p style={{ fontSize: "13px", fontWeight: 700, color: "#fff", margin: "1px 0 0" }}>Fareedан Ahmed</p>
          </div>
          <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: "linear-gradient(135deg,#7c6cf7,#4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px" }}>👤</div>
        </div>
        <div style={{ margin: "10px 14px 0", background: "rgba(255,255,255,0.08)", borderRadius: "12px", padding: "7px 10px", display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
          <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)" }}>🔍</span>
          <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.35)" }}>Search food...</span>
        </div>
        <div style={{ padding: "10px 14px 0", display: "flex", gap: "8px", flexShrink: 0 }}>
          {[{ label: "Available Menu", name: "Snacks", count: "41 Items", color: "#6366f1" }, { label: "Available Menu", name: "Coffee & Tea", count: "18 Items", color: "#8b5cf6" }].map((card) => (
            <div key={card.name} style={{ flex: 1, background: "rgba(255,255,255,0.08)", borderRadius: "14px", padding: "10px 8px", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p style={{ fontSize: "7px", color: "rgba(255,255,255,0.45)", margin: 0 }}>{card.label}</p>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "#fff", margin: "2px 0 0" }}>{card.name}</p>
              <p style={{ fontSize: "7px", color: card.color, margin: "2px 0 0" }}>{card.count}</p>
            </div>
          ))}
        </div>
        <div style={{ margin: "10px 14px 0", background: "linear-gradient(90deg,#4f46e5,#7c3aed)", borderRadius: "12px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
          <span style={{ fontSize: "14px" }}>⚡</span>
          <p style={{ fontSize: "8px", color: "#fff", margin: 0, lineHeight: 1.4 }}>Gain insights into sales trends and<br />make smarter business decisions.</p>
          <span style={{ marginLeft: "auto", fontSize: "9px", color: "rgba(255,255,255,0.6)" }}>›</span>
        </div>
        <div style={{ padding: "10px 14px 0", display: "flex", gap: "6px", flexShrink: 0 }}>
          {["All Menu", "Meals", "Snacks", "Dessert"].map((tab, i) => (
            <div key={tab} style={{ padding: "4px 8px", borderRadius: "20px", fontSize: "7px", fontWeight: i === 0 ? 700 : 400, background: i === 0 ? "#4f46e5" : "rgba(255,255,255,0.08)", color: i === 0 ? "#fff" : "rgba(255,255,255,0.5)" }}>{tab}</div>
          ))}
        </div>
        <div style={{ padding: "8px 14px 0", display: "flex", gap: "8px", flex: 1, overflow: "hidden" }}>
          {[
            { url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&h=100&fit=crop", name: "Tofu Creamy Soup", price: "$8.5" },
            { url: "https://images.unsplash.com/photo-1556742208-999815fca738?w=120&h=100&fit=crop", name: "Beer Creamy Soup", price: "$5.4" },
          ].map((food) => (
            <div key={food.name} style={{ flex: 1, background: "rgba(255,255,255,0.06)", borderRadius: "14px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)" }}>
              <img src={food.url} alt={food.name} style={{ width: "100%", height: "70px", objectFit: "cover", display: "block" }} />
              <div style={{ padding: "6px 8px" }}>
                <p style={{ fontSize: "8px", fontWeight: 600, color: "#fff", margin: 0 }}>{food.name}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "4px" }}>
                  <span style={{ fontSize: "9px", fontWeight: 700, color: "#818cf8" }}>{food.price}</span>
                  <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#4f46e5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", color: "#fff", lineHeight: 1 }}>+</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: "8px 20px 12px", display: "flex", justifyContent: "space-around", borderTop: "1px solid rgba(255,255,255,0.06)", flexShrink: 0 }}>
          {["🏠", "🍽️", "📊", "👤"].map((icon, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
              <span style={{ fontSize: "14px", opacity: i === 0 ? 1 : 0.35 }}>{icon}</span>
              {i === 0 && <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#4f46e5" }} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ReduceWaitSection() {
  return (
    <section id="about" className="bg-[#060680] px-4 py-14 text-white sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">

          {/* LEFT */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.h2
              className="text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl"
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              Reduce Wait Time, Increase Table Availability
            </motion.h2>
            <motion.p
              className="mt-4 max-w-xl text-base text-white/75 sm:text-lg"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              Faster orders lead to quicker dining cycles, opening tables sooner and reducing
              long queues during peak dining hours.
            </motion.p>

            {/* Phone mockup */}
            <div className="relative mt-10 flex w-full justify-center lg:justify-start">
              <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#2e32f2]/40 blur-3xl lg:left-0 lg:translate-x-0" />
              <motion.div
                className="relative w-[200px] sm:w-[230px] md:w-[260px]"
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <PhoneMockup />
              </motion.div>
            </div>
          </div>

          {/* RIGHT — feature cards stagger */}
          <motion.div
            className="space-y-3 sm:space-y-4"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {items.map((item) => (
              <FeatureCard key={item.title} item={item} />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
