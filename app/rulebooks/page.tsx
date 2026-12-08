import type { Metadata } from "next";
import { RULEBOOKS } from "@/data/rulebooks";

export const metadata: Metadata = {
  title: "Dominion 2026 Rulebooks — CUJ Esports",
  description:
    "Event records for the BGMI and Free Fire competitions at Dominion 2026.",
};

export default function RulebooksPage() {
  const rulebooks = Object.values(RULEBOOKS);

  return (
    <main className="rulebooks-page">
      <nav className="page-nav" aria-label="Page navigation">
        <a href="/">Home</a>
        <a href="/#dominion">Dominion results</a>
      </nav>

      <header className="rulebooks-page__hero">
        <p className="meta">Dominion 2026 · Event records</p>
        <h1 className="dsp">Game rulebooks</h1>
        <p>
          These official game rules are retained as part of the Dominion 2026
          event record. Each PDF opens in a new tab and can also be downloaded
          for offline reference.
        </p>
      </header>

      <section className="rulebook-library" aria-label="Available rulebooks">
        {rulebooks.map((rulebook, index) => (
          <article className="rulebook-library__card" key={rulebook.game}>
            <div className="rulebook-library__topline">
              <span className="meta">Official PDF</span>
              <span aria-hidden="true">0{index + 1}</span>
            </div>
            <div>
              <h2 className="dsp">{rulebook.game}</h2>
              <p>Dominion 2026 rules and regulations</p>
            </div>
            <div className="rulebook-library__actions">
              <a
                className="button"
                href={rulebook.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read rulebook <span aria-hidden="true">↗</span>
              </a>
              <a className="rulebook-library__download" href={rulebook.href} download>
                Download PDF <span aria-hidden="true">↓</span>
              </a>
            </div>
          </article>
        ))}
      </section>

      <aside className="rulebooks-page__cta">
        <div>
          <p className="meta">Dominion 2026</p>
          <h2>See the confirmed tournament winners.</h2>
        </div>
        <a className="button" href="/#dominion">
          View results <span aria-hidden="true">→</span>
        </a>
      </aside>
    </main>
  );
}
