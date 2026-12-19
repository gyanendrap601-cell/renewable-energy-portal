
import React from "react";

const images = [
  {
    src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900",
    alt: "Solar panels",
  },
  {
    src: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900",
    alt: "Renewable energy landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=900",
    alt: "Wind turbines",
  },
  {
    src: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900",
    alt: "Wind farm",
  },
  {
    src: "https://images.unsplash.com/photo-1497436072909-60f36a5d9b5b?w=900",
    alt: "Green energy",
  },
  {
    src: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=900",
    alt: "Green forest",
  },
];

function ImageRow({ reverse = false }: { reverse?: boolean }) {
  const rowImages = [...images, ...images];

  return (
    <div className="overflow-hidden">
      <div
        className={`renewable-marquee-track flex w-max gap-5 ${
          reverse ? "renewable-marquee-reverse" : ""
        }`}
      >
        {rowImages.map((image, index) => (
          <div
            key={`${image.alt}-${index}`}
            className="h-40 w-64 shrink-0 overflow-hidden rounded-2xl border border-white/20 shadow-xl sm:h-52 sm:w-80"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EdgeBlurMarqueeHero() {
  return (
    <section className="relative isolate flex min-h-190 flex-col justify-center overflow-hidden bg-[#071b13] px-5 py-24 text-white sm:px-8">
      {/* Background image marquee */}
      <div className="absolute inset-0 -z-20 flex flex-col justify-center gap-5 opacity-50">
        <ImageRow />
        <ImageRow reverse />
        <ImageRow />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#071b13]/75 via-[#071b13]/65 to-[#071b13]/95" />

      {/* Blurred edges */}
      <div className="pointer-events-none absolute inset-0 -z-10 backdrop-blur-[2px] mask-[linear-gradient(to_bottom,black,transparent_22%,transparent_78%,black)]" />

      {/* Hero content */}
      <div className="mx-auto w-full max-w-5xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Building a cleaner and greener future
        </div>

        <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Power Your Community
          <span className="mt-2 block text-emerald-400">
            With Renewable Energy
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
          Discover renewable energy solutions, calculate your potential
          savings, and connect with solar experts. Make your community
          sustainable, one step at a time.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#calculator"
            className="rounded-xl bg-emerald-500 px-8 py-4 font-semibold text-[#071b13] shadow-lg shadow-emerald-500/20 transition hover:-translate-y-1 hover:bg-emerald-400"
          >
            Calculate Your Savings →
          </a>

          <a
            href="#solar-advisor"
            className="rounded-xl border border-white/25 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/20"
          >
            Explore Solar Solutions
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 border-t border-white/15 pt-8 sm:grid-cols-3">
          <div>
            <p className="text-3xl font-semibold text-emerald-400">Solar</p>
            <p className="mt-2 text-sm text-gray-300">
              Clean energy for every rooftop
            </p>
          </div>

          <div>
            <p className="text-3xl font-semibold text-emerald-400">Savings</p>
            <p className="mt-2 text-sm text-gray-300">
              Understand your energy savings
            </p>
          </div>

          <div>
            <p className="text-3xl font-semibold text-emerald-400">Community</p>
            <p className="mt-2 text-sm text-gray-300">
              Build a sustainable neighbourhood
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
