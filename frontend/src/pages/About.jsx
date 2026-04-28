import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const principles = [
    {
      title: 'Intentional Curation',
      description:
        'Every drop is selected around wearability, quality, and confidence instead of fleeting hype.',
    },
    {
      title: 'Effortless Discovery',
      description:
        'We design shopping flows that feel calm and focused so your style decisions come naturally.',
    },
    {
      title: 'Human-Centered Support',
      description:
        'From first browse to final delivery, we keep communication transparent and genuinely helpful.',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Trend Research',
      description: 'We monitor silhouettes, textures, and colors to identify what will matter next.',
    },
    {
      step: '02',
      title: 'Collection Building',
      description: 'Our team tests fit, finish, and versatility before any product is published.',
    },
    {
      step: '03',
      title: 'Refined Delivery',
      description: 'Fast fulfillment and clear updates make your post-checkout experience frictionless.',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-primary-100 blur-3xl opacity-80" />
        <div className="absolute top-64 -left-20 h-64 w-64 rounded-full bg-rose-100 blur-3xl opacity-70" />
        <div className="absolute bottom-24 right-0 h-72 w-72 rounded-full bg-amber-100 blur-3xl opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 space-y-20">
        <section className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fadeIn">
            <p className="inline-flex items-center rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-primary-700 border border-primary-100 shadow-sm">
              ABOUT JM'S FASHIONISTA
            </p>
            <h1 className="mt-5 text-4xl font-bold text-gray-900 tracking-tight sm:text-5xl lg:text-6xl leading-tight">
              Crafting Style That
              <span className="block text-transparent bg-clip-text premium-gradient">Feels Personal</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-2xl">
              Founded in 2024, we built JM'S Fashionista to make premium fashion accessible without losing personality.
              We curate modern pieces that help you dress with clarity, comfort, and confidence every day.
            </p>

            <div className="mt-7 h-px w-40 bg-gradient-to-r from-primary-500/70 via-primary-300/50 to-transparent" />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/50 bg-white/75 backdrop-blur-lg p-5 text-center shadow-lg shadow-black/5">
                <p className="text-3xl font-black text-primary-600">10k+</p>
                <p className="mt-1 text-sm uppercase tracking-wide font-semibold text-gray-500">Happy Customers</p>
              </div>
              <div className="rounded-2xl border border-white/50 bg-white/75 backdrop-blur-lg p-5 text-center shadow-lg shadow-black/5">
                <p className="text-3xl font-black text-primary-600">500+</p>
                <p className="mt-1 text-sm uppercase tracking-wide font-semibold text-gray-500">Premium Designs</p>
              </div>
              <div className="rounded-2xl border border-white/50 bg-white/75 backdrop-blur-lg p-5 text-center shadow-lg shadow-black/5">
                <p className="text-3xl font-black text-primary-600">24/7</p>
                <p className="mt-1 text-sm uppercase tracking-wide font-semibold text-gray-500">Customer Support</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 hover:bg-primary-700 transition-colors"
              >
                Explore Collection
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:border-primary-300 hover:text-primary-700 transition-colors"
              >
                Contact Team
              </Link>
            </div>
          </div>

          <div className="relative animate-fadeIn">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200"
                alt="JM'S Fashionista Studio"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl border border-white/70 bg-white/85 backdrop-blur-xl p-4 w-56 shadow-xl">
              <p className="text-xs font-semibold text-gray-500 tracking-[0.18em]">OUR PROMISE</p>
              <p className="mt-2 text-sm font-semibold text-gray-900 leading-relaxed">Curated, quality-first products with a premium shopping experience.</p>
            </div>
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-2xl bg-primary-500/20 backdrop-blur-sm rotate-6" />
          </div>
        </section>

        <section className="rounded-3xl border border-white/60 bg-white/70 backdrop-blur-lg p-7 sm:p-10 shadow-xl shadow-black/5">
          <p className="font-serif text-2xl sm:text-3xl text-gray-900 leading-relaxed sm:leading-relaxed max-w-4xl">
            "Great style should feel effortless, expressive, and lasting. We create a space where each piece belongs in
            real wardrobes, not just in trends."
          </p>
          <p className="mt-4 text-sm font-semibold tracking-[0.16em] text-primary-700 uppercase">Founder Note</p>
        </section>

        <section>
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Principles Behind Every Piece
            </h2>
            <p className="mt-3 text-gray-600 text-lg">
              Our brand values guide what we launch, how we serve, and how we continue to grow.
            </p>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {principles.map((item, index) => (
              <article key={item.title} className="rounded-3xl p-7 border border-white/50 bg-white/80 backdrop-blur-lg shadow-lg shadow-black/5">
                <p className="text-xs font-bold tracking-[0.18em] text-primary-600">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-bold text-gray-900">{item.title}</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white/90 border border-white/70 shadow-xl p-7 sm:p-10">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">How We Build Better Fashion</h2>
            <p className="mt-3 text-gray-600 text-lg">
              Our workflow blends style intelligence with quality control, then delivers with speed.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {process.map((item, index) => (
              <article key={item.step} className="relative rounded-2xl border border-gray-100 bg-gray-50/60 p-6">
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 h-px w-6 bg-primary-200" />
                )}
                <p className="text-primary-600 font-extrabold text-xs tracking-[0.18em]">STEP {item.step}</p>
                <h3 className="mt-2 text-xl font-bold text-gray-900">{item.title}</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
