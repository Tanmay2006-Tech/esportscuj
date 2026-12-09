import Image from "next/image";
import SiteHeader from "@/app/components/site-header";
import ScrollReveal from "@/app/components/scroll-reveal";
import { games, siteData } from "@/data/site";

const clubMoments = [
  {
    src: "/img/anantkhel-community.png",
    alt: "CUJ students gathered together at a campus sports meet.",
  },
  {
    src: "/img/cuj-esports-team.png",
    alt: "CUJ Esports members standing together at a campus event.",
  },
  {
    src: "/img/cuj-team-campus.png",
    alt: "CUJ Esports members posing together inside a campus venue.",
  },
  {
    src: "/img/cuj-club-gathering.png",
    alt: "CUJ students gathered beside an esports display.",
  },
  {
    src: "/img/cuj-team-jerseys.png",
    alt: "CUJ students wearing club jerseys at an indoor gathering.",
  },
  {
    src: "/img/cuj-campus-event.png",
    alt: "CUJ students together at a university event.",
  },
  {
    src: "/img/cuj-mobile-gaming-session.png",
    alt: "A student playing a mobile game during a club session.",
  },
] as const;

function SectionHeading({
  number,
  eyebrow,
  title,
  children,
}: {
  number: string;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-heading__topline">
        <span className="section-heading__number">{number}</span>
        <span className="meta">{eyebrow}</span>
      </div>
      <h2 className="section-heading__title">{title}</h2>
      {children ? <div className="section-heading__copy">{children}</div> : null}
    </div>
  );
}

function GamePanel({ game, index }: { game: (typeof games)[number]; index: number }) {
  return (
    <a
      className={`game-panel game-panel--open game-panel--${index + 1}`}
      data-reveal
      href={`/registration?game=${encodeURIComponent(game)}`}
      key={game}
      aria-label={`Check ${game} tournament registration`}
    >
      {index === 0 ? <span className="game-panel__index">01 <span>/ 04</span></span> : null}
      <h3 className="game-panel__label">{game}</h3>
      <span className="game-panel__action">Registration link <span aria-hidden="true">↗</span></span>
    </a>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <ScrollReveal />
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <Image
            className="hero__image"
            src="/img/hero-gaming-lab.png"
            alt="Players gathered across a gaming lab during a CUJ Esports session."
            fill
            priority
            sizes="100vw"
          />
          <div className="hero__veil" aria-hidden="true" />
          <div className="hero__content">
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-rule" aria-hidden="true" />
              Central University of Jammu
            </p>
            <h1 className="hero__title" id="hero-title">
              <span className="hero__line hero__line--one">The Campus.</span>
              <span className="hero__line hero__line--two">The Competition.</span>
              <span className="hero__line hero__line--three">
                The <span className="hero__accent">Champions.</span>
              </span>
            </h1>
            <div className="hero__foot">
              <p className="hero__statement">
                The home of competitive gaming at Central University of Jammu.
              </p>
              <div className="hero__identity">
                <Image
                  src="/img/logo-esports-cuj.png"
                  alt="CUJ Esports"
                  width={68}
                  height={68}
                  priority
                  className="hero__logo"
                />
                <span>
                  <strong>CUJ Esports</strong>
                  <small>Central University of Jammu</small>
                </span>
              </div>
            </div>
          </div>
          <a className="hero__scroll" href="#anantkhel">
            <span>Scroll to explore</span>
            <i aria-hidden="true" />
          </a>
          <div className="hero__index" aria-hidden="true">
            <span>CUJ</span>
            <span>01 / 05</span>
          </div>
        </section>

        <div className="ticker" aria-label="CUJ Esports event history">
          <div className="ticker__track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="ticker__group" key={copy}>
                {siteData.ticker.map((item, index) => (
                  <span className="ticker__item" key={`${copy}-${index}`}>
                    {item}
                    <i aria-hidden="true">✳</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="event-summary" aria-label="Completed event summary">
          {siteData.eventSummary.map((item, index) => (
            <div className="event-summary__item" data-reveal key={item.label}>
              <span className="event-summary__index">0{index + 1}</span>
              <dl><dt>{item.label}</dt><dd>{item.value}</dd></dl>
            </div>
          ))}
        </div>

        <section className="anantkhel section-shell" id="anantkhel" aria-labelledby="anantkhel-title">
          <div className="anantkhel__visual" data-reveal>
            <Image
              src="/img/anantkhel-2026-poster.png"
              alt="Anantkhel 2026 annual sports meet poster featuring the CUJ Esports competitions."
              fill
              sizes="(max-width: 760px) 100vw, 55vw"
              className="anantkhel__image"
            />
          </div>
          <div className="anantkhel__copy" data-reveal>
            <div className="section-heading__topline">
              <span className="section-heading__number">01</span>
              <span className="meta">Featured event</span>
            </div>
            <h2 className="anantkhel__title" id="anantkhel-title">
              Anantkhel <span>2026</span>
            </h2>
            <p className="anantkhel__subtitle">
              The annual sports meet of Central University of Jammu.
            </p>
            <p className="anantkhel__description">
              CUJ Esports brought its four core games to Anantkhel 2026, alongside
              the event’s PlayStation games bracket.
            </p>
            <a className="text-link" href="#anantkhel-results">
              <span>Explore the results</span>
              <i aria-hidden="true">↘</i>
            </a>
            <div className="anantkhel__games" aria-label="Anantkhel 2026 games">
              {games.map((game) => <span key={game}>{game}</span>)}
            </div>
          </div>
        </section>

        <section className="games-section section-shell" id="games" aria-labelledby="games-title">
          <SectionHeading number="02" eyebrow="The line-up" title="Four ways to compete.">
            <p>Four games the club brings to campus. One community behind every match.</p>
          </SectionHeading>
          <div className="games-grid" aria-label="CUJ Esports game lineup">
            {games.map((game, index) => <GamePanel game={game} index={index} key={game} />)}
          </div>
        </section>

        <section className="tournaments-section section-shell" id="tournaments" aria-labelledby="tournaments-title">
          <SectionHeading number="03" eyebrow="On the record" title="Tournaments.">
            <p>Campus competition, made real. Explore the events and their official records.</p>
          </SectionHeading>
          <div className="tournament-list" id="dominion">
            <article className="tournament tournament--dominion" data-reveal>
              <div className="tournament__image-wrap">
                <Image
                  src="/img/dominion-2026-poster.png"
                  alt="Dominion 2026 Engineering Day event poster"
                  fill
                  sizes="(max-width: 760px) 100vw, 45vw"
                  className="tournament__image"
                />
                <span className="tournament__image-label">Event file / 01</span>
              </div>
              <div className="tournament__body">
                <div className="section-heading__topline">
                  <span className="section-heading__number">01</span>
                  <span className="meta">Completed · {siteData.dominion.occasion}</span>
                </div>
                <h3>{siteData.dominion.name}</h3>
                <p className="tournament__context">
                  Held on Engineering Day at the {siteData.dominion.venue}.
                </p>
                <dl className="tournament__facts">
                  <div><dt>Date</dt><dd>{siteData.dominion.date}</dd></div>
                  <div><dt>Games</dt><dd>BGMI · Free Fire</dd></div>
                </dl>
                <a className="text-link" href="/rulebooks">
                  <span>View Dominion rulebooks</span>
                  <i aria-hidden="true">↗</i>
                </a>
              </div>
            </article>

            <article className="tournament tournament--anantkhel" data-reveal>
              <div className="tournament__image-wrap">
                <Image
                  src="/img/anantkhel-2026-poster.png"
                  alt="Anantkhel 2026 annual sports meet poster featuring the CUJ Esports competitions."
                  fill
                  sizes="(max-width: 760px) 100vw, 45vw"
                  className="tournament__image"
                />
              </div>
              <div className="tournament__body">
                <div className="section-heading__topline">
                  <span className="section-heading__number">02</span>
                  <span className="meta">Completed · Annual sports meet</span>
                </div>
                <h3>Anantkhel 2026</h3>
                <p className="tournament__context">
                  CUJ Esports brought its four core games to the annual sports meet,
                  alongside the separate PlayStation games bracket.
                </p>
                <dl className="tournament__facts">
                  <div><dt>Club games</dt><dd>BGMI · Free Fire · Valorant · Call of Duty</dd></div>
                  <div><dt>Results</dt><dd>Four game results · Tekken 8 participants</dd></div>
                </dl>
                <a className="text-link" href="#anantkhel-results">
                  <span>View event results</span>
                  <i aria-hidden="true">↘</i>
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="results-section section-shell" id="results" aria-labelledby="results-title">
          <SectionHeading number="04" eyebrow="The results are in" title="Earned. Remembered.">
            <p>Every placement preserved from the official event records.</p>
          </SectionHeading>

          <div className="result-event" id="anantkhel-results">
            <div className="result-event__heading" data-reveal>
              <span className="meta">01 / Event results</span>
              <h3>Anantkhel <em>2026</em></h3>
              <span className="result-event__aside">Central University of Jammu</span>
            </div>
            <div className="result-games">
              {siteData.anantkhel.results.map((result, index) => (
                <article className="result-game" data-reveal key={result.game}>
                  <header className="result-game__head">
                    <span className="result-game__index">0{index + 1}</span>
                    <div>
                      <h4>{result.game}</h4>
                      <p className="meta">{result.category} category</p>
                    </div>
                    <span className="result-game__status">Final</span>
                  </header>
                  <ol className="placement-list">
                    {result.places.map((place) => (
                      <li key={`${place.place}-${place.department}`}>
                        <span className="placement-list__place">0{place.place}</span>
                        <span className="placement-list__department">{place.department}</span>
                        <span className={`badge${place.medal === "Gold" ? " badge--winner" : ""}`}>
                          {place.medal}
                        </span>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>

            <div className="tekken-record" data-reveal>
              <div className="tekken-record__intro">
                <span className="meta">Participant record</span>
                <h4>Tekken 8</h4>
                <p>Participants listed by category. These are not rankings.</p>
              </div>
              <div className="tekken-record__categories">
                {siteData.anantkhel.tekken8.map((category) => (
                  <div className="tekken-category" key={category.category}>
                    <h5>{category.category}</h5>
                    <ul>
                      {category.participants.map((participant) => (
                        <li key={participant.name}>
                          <span>{participant.name}</span>
                          <small>{participant.department}</small>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="result-event result-event--dominion" id="dominion-results">
            <div className="result-event__heading" data-reveal>
              <span className="meta">02 / Event results</span>
              <h3>Dominion <em>2026</em></h3>
              <span className="result-event__aside">Engineering Day · {siteData.dominion.date}</span>
            </div>
            <div className="dominion-winners">
              {siteData.dominion.games.map((game, index) => (
                <article className="dominion-winner" data-reveal key={game.name}>
                  <span className="dominion-winner__index">0{index + 1}</span>
                  <span className="meta">{game.name}</span>
                  <h4>{game.winner}</h4>
                  <span className="badge badge--winner">Winner</span>
                </article>
              ))}
            </div>
          </div>

          <div className="honours" id="achievements">
            <div className="honours__heading" data-reveal>
              <span className="meta">Beyond campus</span>
              <h3>Achievements</h3>
            </div>
            <div className="honours__list">
              {siteData.achievements.map((achievement, index) => (
                <article className="honour" data-reveal key={`${achievement.host}-${achievement.title}`}>
                  <span className="honour__index">0{index + 1}</span>
                  <span className={`honour__place${achievement.gold ? " honour__place--winner" : ""}`}>
                    {achievement.posLabel}
                  </span>
                  <h4>{achievement.title}</h4>
                  <p>{achievement.host}</p>
                  <span className="honour__year">{achievement.year}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="archive" id="archive">
            <div className="archive__heading" data-reveal>
              <span className="meta">From the archive</span>
              <h3>Built over time.</h3>
            </div>
            <div className="archive__list">
              {siteData.archive.map((event, index) => (
                <article className="archive-event" data-reveal key={event.title}>
                  <span className="archive-event__index">0{index + 1}</span>
                  <span className="archive-event__year">{event.year}</span>
                  <div className="archive-event__main">
                    <h4>{event.title}</h4>
                    <p>{event.note}</p>
                  </div>
                  <div className="archive-event__meta">
                    <span>{event.game}</span>
                    <span>{event.date}</span>
                    <span>{event.venue}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section-shell" id="about" aria-labelledby="about-title">
          <SectionHeading number="05" eyebrow="About the club" title="More than a game.">
            <p>
              CUJ Esports is the competitive gaming community of Central University
              of Jammu, bringing together players, creators and gaming enthusiasts.
            </p>
          </SectionHeading>
          <div className="stat-strip" aria-label="CUJ Esports in numbers">
            {siteData.stats.map((stat, index) => (
              <div className="stat" data-reveal key={stat.l}>
                <span className="stat__index">0{index + 1}</span>
                <strong>{stat.v}</strong>
                <span>{stat.l}</span>
              </div>
            ))}
          </div>
          <div className="about-principles">
            {siteData.principles.map((principle, index) => (
              <article className="principle" data-reveal key={principle.w}>
                <span className="principle__index">0{index + 1}</span>
                <h3>{principle.w}<span>.</span></h3>
                <p>{principle.d}</p>
              </article>
            ))}
          </div>
          <div className="about-events" data-reveal>
            <p className="meta">The record so far</p>
            <p>
              CUJ Esports brings competitive gaming to Central University of Jammu,
              connecting players and gaming enthusiasts across campus. Dominion 2026
              was held on Engineering Day, while Anantkhel 2026 featured the club’s four core titles
              alongside a separate PlayStation bracket.
            </p>
          </div>
          <div className="club-gallery" aria-labelledby="club-gallery-title">
            <div className="club-gallery__heading" data-reveal>
              <span className="meta">From around the club</span>
              <h3 id="club-gallery-title">A club in motion.</h3>
              <p>Practice, people and shared moments from CUJ Esports.</p>
            </div>
            <div className="club-gallery__grid">
              {clubMoments.map((moment, index) => (
                <figure className={`club-photo club-photo--${index + 1}`} data-reveal key={moment.src}>
                  <Image
                    src={moment.src}
                    alt={moment.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 50vw"
                    className="club-photo__image"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="team-section section-shell" id="team" aria-labelledby="team-title">
          <SectionHeading number="06" eyebrow="The people behind it" title="A team game.">
            <p>The organizers and faculty behind CUJ Esports.</p>
          </SectionHeading>
          <div className="team-block" data-reveal>
            <div className="team-block__heading">
              <span className="meta">Organizing committee</span>
              <span className="team-block__count">{String(siteData.committee.length).padStart(2, "0")}</span>
            </div>
            <div className="team-grid">
              {siteData.committee.map((member, index) => (
                <article className="team-member" key={member.roll}>
                  <span className="team-member__index">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                  <small>{member.roll} <i>·</i> {member.year}</small>
                </article>
              ))}
            </div>
          </div>
          <div className="faculty-block" data-reveal>
            <span className="meta">Faculty conveners</span>
            <ul>
              {siteData.faculty.map((name) => <li key={name}>{name}</li>)}
            </ul>
            <Image
              src="/img/logo-cuj-university.png"
              alt="Central University of Jammu crest"
              width={94}
              height={94}
              className="faculty-block__crest"
            />
          </div>
        </section>

        <section className="community-section" id="community" aria-labelledby="community-title">
          <div className="community-section__intro" data-reveal>
            <span className="meta">Where the club lives</span>
            <h2 id="community-title">Find your<br /><em>people.</em></h2>
          </div>
          <div className="community-links">
            <a className="community-link" href="https://instagram.com/esportscuj" target="_blank" rel="noopener noreferrer" data-reveal>
              <span className="community-link__index">01</span>
              <span className="community-link__name">Instagram</span>
              <span className="community-link__detail">@esportscuj — posters, results, announcements</span>
              <span className="community-link__arrow" aria-hidden="true">↗</span>
            </a>
            <a className="community-link" href="https://discord.gg/XjHQFpmRe" target="_blank" rel="noopener noreferrer" data-reveal>
              <span className="community-link__index">02</span>
              <span className="community-link__name">Discord</span>
              <span className="community-link__detail">discord.gg/XjHQFpmRe — scrims, teams, day-to-day</span>
              <span className="community-link__arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="final-callout" aria-label="CUJ Esports">
          <div className="final-callout__inner" data-reveal>
            <span className="meta">CUJ Esports · Events, teams and results</span>
            <p>Campus<br /><span>competition.</span></p>
            <a className="text-link" href="#home"><span>Back to the top</span><i aria-hidden="true">↑</i></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__top">
          <a className="site-footer__brand" href="#home" aria-label="CUJ Esports, back to top">
            <Image src="/img/logo-esports-cuj.png" alt="" width={58} height={58} />
            <span>E-Sports Club CUJ<small>Central University of Jammu</small></span>
          </a>
          <nav className="site-footer__nav" aria-label="Footer navigation">
            <a href="#home">Home</a>
            <a href="#games">Games</a>
            <a href="#tournaments">Tournaments</a>
            <a href="#results">Results</a>
            <a href="#about">About</a>
            <a href="/registration">Registration</a>
            <a href="/rulebooks">Rulebooks</a>
          </nav>
          <div className="site-footer__social">
            <a href="https://instagram.com/esportscuj" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <a href="https://discord.gg/XjHQFpmRe" target="_blank" rel="noopener noreferrer">Discord ↗</a>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>E-Sports Club CUJ, Central University of Jammu</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
