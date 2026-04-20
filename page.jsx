export default function AmazonAffiliatePromoSite() {
  const products = [
    {
      name: "Heavy-Duty Work Boots",
      category: "Work Gear",
      description:
        "Comfortable, durable boots made for long shifts, job sites, and everyday use.",
      image:
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
      link: "#",
    },
    {
      name: "Welding Gloves",
      category: "Safety",
      description:
        "Reliable hand protection with a secure fit and enough flexibility for daily work.",
      image:
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
      link: "#",
    },
    {
      name: "Tool Backpack",
      category: "Tools",
      description:
        "Keep your gear organized with a rugged backpack made for tools and accessories.",
      image:
        "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=80",
      link: "#",
    },
    {
      name: "Jobsite Water Bottle",
      category: "Everyday Essentials",
      description:
        "A tough insulated bottle that helps keep drinks cold through long days at work.",
      image:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
      link: "#",
    },
    {
      name: "LED Work Light",
      category: "Lighting",
      description:
        "Bright, portable lighting for garages, workshops, and low-light jobsite tasks.",
      image:
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
      link: "#",
    },
    {
      name: "Tape Measure Set",
      category: "Measuring",
      description:
        "A dependable measuring tool set for accurate cuts, layouts, and quick checks.",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800 bg-zinc-950/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold tracking-wide">Trade Picks</h1>
            <p className="text-sm text-zinc-400">Gear and products worth checking out</p>
          </div>
          <nav className="hidden gap-6 text-sm text-zinc-300 md:flex">
            <a href="#products" className="hover:text-white">Products</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#disclosure" className="hover:text-white">Disclosure</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1 text-sm text-amber-300">
            Amazon Product Recommendations
          </p>
          <h2 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Find solid gear without wasting money.
          </h2>
          <p className="mt-6 max-w-xl text-lg text-zinc-300">
            I share useful Amazon finds for work, tools, safety, and everyday gear. Browse top picks,
            compare products, and grab the ones that fit your needs.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#products"
              className="rounded-2xl bg-amber-500 px-6 py-3 font-semibold text-black transition hover:scale-[1.02]"
            >
              Shop Picks
            </a>
            <a
              href="#about"
              className="rounded-2xl border border-zinc-700 px-6 py-3 font-semibold text-white transition hover:border-zinc-500"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            <div className="text-3xl font-bold">Top Gear</div>
            <p className="mt-2 text-zinc-400">Curated product picks for work and daily life.</p>
          </div>
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            <div className="text-3xl font-bold">Real Use</div>
            <p className="mt-2 text-zinc-400">Built for products you can actually recommend.</p>
          </div>
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl sm:col-span-2">
            <div className="text-3xl font-bold">Simple Affiliate Website</div>
            <p className="mt-2 text-zinc-400">
              Replace the product links with your Amazon affiliate links and start promoting your picks.
            </p>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-amber-300">Featured</p>
            <h3 className="mt-2 text-3xl font-bold">Recommended Products</h3>
          </div>
          <p className="max-w-md text-right text-sm text-zinc-400">
            Add your own Amazon affiliate links, images, product titles, and reviews here.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.name}
              className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-xl transition hover:-translate-y-1"
            >
              <img src={product.image} alt={product.name} className="h-56 w-full object-cover" />
              <div className="p-6">
                <p className="text-sm text-amber-300">{product.category}</p>
                <h4 className="mt-2 text-2xl font-bold">{product.name}</h4>
                <p className="mt-3 text-zinc-400">{product.description}</p>
                <a
                  href={product.link}
                  className="mt-6 inline-block rounded-2xl bg-white px-5 py-3 font-semibold text-black transition hover:scale-[1.02]"
                >
                  View on Amazon
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-8 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-amber-300">About</p>
            <h3 className="mt-3 text-3xl font-bold">Why this site works</h3>
            <p className="mt-4 text-zinc-300">
              A focused website helps you organize your Amazon recommendations in one place. You can send
              traffic here from TikTok, YouTube, Instagram, or anywhere else.
            </p>
          </div>
          <div className="space-y-4 text-zinc-300">
            <div className="rounded-2xl bg-zinc-800/70 p-4">Promote products by niche instead of posting random links.</div>
            <div className="rounded-2xl bg-zinc-800/70 p-4">Build trust with short descriptions and honest recommendations.</div>
            <div className="rounded-2xl bg-zinc-800/70 p-4">Make it easier for people to browse everything you recommend.</div>
          </div>
        </div>
      </section>

      <section id="disclosure" className="mx-auto max-w-7xl px-6 pb-16">
        <div className="rounded-3xl border border-amber-500/30 bg-amber-500/10 p-6 text-sm text-amber-100">
          <strong>Affiliate Disclosure:</strong> This website may contain affiliate links. As an Amazon
          Associate, I may earn from qualifying purchases.
        </div>
      </section>

      <footer className="border-t border-zinc-800 px-6 py-8 text-center text-sm text-zinc-500">
        © 2026 Trade Picks. Built to promote Amazon products.
      </footer>
    </div>
  );
}
