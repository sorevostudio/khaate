export default function Privacy() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-20 prose prose-invert">
      <h1 className="font-display text-4xl mb-6">Privacy, briefly.</h1>
      <p className="text-khaate-paper/70 leading-relaxed">
        Khaate reads your Swiggy order history through Swiggy&rsquo;s official MCP API only when you explicitly authorize it. We process the data in-memory to generate one roast and a share card. We do not store your raw orders, do not sell anything, do not target ads, and do not train models on your data.
      </p>
      <p className="text-khaate-paper/70 leading-relaxed mt-4">
        We retain only: the archetype label, aggregate stats (total orders, total spent, late-night count), and the roast text — for 24 hours, then we delete them. You can email <a className="text-khaate-ember underline" href="mailto:hello@khaate.app">hello@khaate.app</a> for deletion at any time.
      </p>
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-khaate-paper/40 mt-12">v0.1 · last updated 2026-04-28</p>
    </main>
  );
}
