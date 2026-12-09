import type { Metadata } from "next";
import Image from "next/image";
import { gameRegistrationUrls, games } from "@/data/site";

export const metadata: Metadata = {
  title: "Tournament Registration | CUJ Esports",
  description: "Check tournament registration availability for CUJ Esports games.",
};

const gameArtwork: Record<(typeof games)[number], string> = {
  BGMI: "/img/games/bgmi.webp",
  "Free Fire": "/img/games/free-fire.webp",
  Valorant: "/img/games/valorant.webp",
  "Call of Duty": "/img/games/call-of-duty.webp",
};

type RegistrationPageProps = {
  searchParams: Promise<{ game?: string | string[] }>;
};

export default async function RegistrationPage({ searchParams }: RegistrationPageProps) {
  const query = await searchParams;
  const requestedGame = Array.isArray(query.game) ? query.game[0] : query.game;
  const selectedGame = games.find((game) => game.toLowerCase() === requestedGame?.toLowerCase()) ?? null;
  const registrationUrl = selectedGame ? gameRegistrationUrls[selectedGame] : null;
  const isOpen = Boolean(registrationUrl);

  return (
    <main className="registration-page">
      <a className="skip-link" href="#registration-main">Skip to content</a>
      <header className="registration-header">
        <a className="registration-header__brand" href="/#home" aria-label="CUJ Esports home">
          <Image src="/img/logo-esports-cuj.png" alt="" width={44} height={44} priority />
          <span>CUJ <b>ESPORTS</b></span>
        </a>
        <a className="registration-header__back" href="/#games">Back to the games <span aria-hidden="true">↗</span></a>
      </header>

      <section className="registration-hero" id="registration-main" aria-labelledby="registration-title">
        <div className="registration-copy">
          <p className="registration-eyebrow"><span /> Tournament desk <i>·</i> Central University of Jammu</p>
          {selectedGame ? <p className="registration-game">{selectedGame} / Registration</p> : null}
          <h1 id="registration-title">
            {isOpen ? <>Entries are <em>open.</em></> : <>No tournament <em>open.</em></>}
          </h1>
          <p className="registration-description">
            {isOpen
              ? `Registration for ${selectedGame} is live. Continue to the official entry page to sign up.`
              : selectedGame
                ? `There isn’t an active ${selectedGame} tournament right now. Check back here when the next registration opens.`
                : "There isn’t an active tournament right now. Check back here when the next registration opens."}
          </p>

          <div className={`registration-state${isOpen ? " registration-state--open" : ""}`} role="status">
            <span className="registration-state__dot" aria-hidden="true" />
            <span><strong>{isOpen ? "Registration open" : "No active tournament"}</strong><small>{isOpen ? "Entries are being accepted" : "The next event will appear here"}</small></span>
            <b>{isOpen ? "LIVE" : "—"}</b>
          </div>

          <div className="registration-actions">
            {registrationUrl ? (
              <a className="registration-button" href={registrationUrl} target="_blank" rel="noreferrer">
                Continue to registration <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <a className="registration-button" href="/#tournaments">
                View tournament history <span aria-hidden="true">↗</span>
              </a>
            )}
            <a className="registration-secondary" href="/#games">Explore all four games</a>
          </div>
          <p className="registration-note">BGMI · Free Fire · Valorant · Call of Duty</p>
        </div>

        <div className="registration-stage" aria-label={selectedGame ? `${selectedGame} artwork` : "CUJ Esports game artwork"}>
          <div className="registration-stage__orbit" aria-hidden="true" />
          {selectedGame ? (
            <figure className="registration-art">
              <div className="registration-art__surface">
                <Image src={gameArtwork[selectedGame]} alt={`${selectedGame} at CUJ Esports`} fill priority sizes="(max-width: 800px) 90vw, 48vw" />
              </div>
              <figcaption><span>{selectedGame}</span><b>{isOpen ? "Registration live" : "Tournament status"}</b></figcaption>
            </figure>
          ) : (
            <div className="registration-game-wall">
              {games.map((game) => (
                <a href={`/registration?game=${encodeURIComponent(game)}`} key={game} aria-label={`Check ${game} registration`}>
                  <Image src={gameArtwork[game]} alt="" fill sizes="(max-width: 800px) 44vw, 24vw" />
                </a>
              ))}
            </div>
          )}
          <p className="registration-stage__caption"><span>CUJ / ESPORTS</span><span>Play · Compete · Connect</span></p>
        </div>
      </section>

      <section className="registration-games" aria-labelledby="registration-games-title">
        <div className="registration-games__heading">
          <div><p className="registration-eyebrow"><span /> All four games</p><h2 id="registration-games-title">Pick your <em>arena.</em></h2></div>
          <p>Registration availability is shown on each game page.</p>
        </div>
        <div className="registration-games__list">
          {games.map((game, index) => (
            <a href={`/registration?game=${encodeURIComponent(game)}`} key={game}>
              <span>0{index + 1}</span><strong>{game}</strong><i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
      </section>

      <footer className="registration-footer">
        <a href="/#home">CUJ Esports</a><span>Central University of Jammu</span><a href="/#games">Return to the club site ↑</a>
      </footer>
    </main>
  );
}
