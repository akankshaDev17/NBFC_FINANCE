// components/Hero.jsx
import Hero from '../assets/Hero.jpg';

export default function HeroSection() {
  return (
    <section className="relative w-full">
      {/* Background image */}
      <div className="relative h-[60vh] min-h-[380px] w-full sm:h-[70vh] lg:h-[85vh]">
        <img
          src={Hero}
          alt="Paul Merchants Finance Hero"
          className="absolute inset-0 h-full w-full object-cover object-top sm:object-center"
        />

        {/* Overlay (subtle for readability) */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-6xl items-center px-4">
          <div className="max-w-3xl text-center sm:text-left">
            <h1 className="text-2xl font-bold leading-snug text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Empowering NBFCs,
              <br className="hidden sm:block" />
              Fueling India&apos;s Growth!
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-white/90 sm:text-lg md:text-xl">
              Your Strategic Partner in Expanding Credit Access.
            </p>

            {/* CTA row */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
              <a
                href="/get-loan"
                className="rounded-md bg-indigo-900 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-800 transition"
              >
                Get Started
              </a>
              <a
                href="/products"
                className="rounded-md bg-white/90 px-5 py-3 text-sm font-semibold text-indigo-900 backdrop-blur hover:bg-white transition"
              >
                View Products
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
