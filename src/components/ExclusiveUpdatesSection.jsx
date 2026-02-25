export default function ExclusiveUpdatesSection() {
  return (
    <section id="article" className="bg-[#f3f3f5] px-4 pb-14 text-white sm:px-6 md:px-8 md:pb-20 lg:px-10 lg:pb-24">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="relative overflow-hidden rounded-[18px] sm:rounded-[22px] md:rounded-[26px] lg:rounded-[28px]">
          <img
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1800&q=80"
            alt="Customer paying with card"
            className="h-[320px] w-full object-cover sm:h-[360px] md:h-[400px] lg:h-[460px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />

          {/* Text overlay — tight on tablet */}
          <div className="absolute left-4 top-5 max-w-[55%] sm:left-6 sm:top-6 sm:max-w-md md:left-8 md:top-8 md:max-w-sm lg:left-10 lg:top-10 lg:max-w-lg">
            <h2 className="text-xl font-semibold leading-[1.1] sm:text-3xl md:text-3xl lg:text-5xl xl:text-6xl">
              Exclusive Updates.
              <br />
              Special Discounts.
              <br />
              Just For You.
            </h2>
            <p className="mt-2 text-xs text-white/80 sm:mt-3 sm:text-sm md:mt-4 md:text-sm lg:text-base">
              Faster orders lead to quicker dining cycles, opening tables sooner and reducing long queues during peak
              dining hours.
            </p>
          </div>

          {/* Buttons */}
          <div className="absolute bottom-4 left-4 flex gap-2 sm:bottom-6 sm:left-6 sm:gap-3 md:bottom-7 md:left-8 lg:bottom-8 lg:left-10">
            <button className="rounded-full bg-[#0d0f18] px-4 py-2 text-xs font-semibold text-white sm:px-6 sm:py-2.5 sm:text-sm md:px-6 md:text-sm lg:px-7 lg:py-3">
              Book A Call
            </button>
            <button className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#15151c] sm:px-6 sm:py-2.5 sm:text-sm md:px-6 md:text-sm lg:px-7 lg:py-3">
              Get Access Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
