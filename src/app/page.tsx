export default function Home() {
  return (
    <main className="mx-auto grid min-h-svh w-full max-w-6xl grid-rows-[auto_1fr_auto] px-6 py-8 sm:px-12 sm:py-12">
      <header className="relative flex items-center gap-4 border-b border-white/15 pb-6">
        <span aria-hidden="true" className="brand-mark" />
        <p className="text-xs font-bold tracking-[0.16em] uppercase sm:text-sm">
          Holbrook Truck Repairs LLC.
        </p>
      </header>

      <section aria-labelledby="launch-title" className="relative grid content-center py-20 sm:py-28">
        <h1
          id="launch-title"
          className="text-[clamp(3.5rem,11vw,9rem)] leading-[0.86] font-black tracking-[-0.065em] uppercase"
        >
          Coming <span className="block text-signal">Soon</span>
        </h1>
        <p className="mt-8 max-w-sm text-base leading-relaxed text-stone-300 sm:text-lg">
          We’re getting our website ready. Check back soon.
        </p>
      </section>

      <footer className="relative border-t border-white/15 pt-6 text-xs font-semibold tracking-wide text-stone-300 sm:text-sm">
        holbrooktruckrepairs.com
      </footer>
    </main>
  );
}


// we have to make one more page for our team section in the stitch design
// and that page will be accessible through our home page and   