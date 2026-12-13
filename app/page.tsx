import { LiveIndicator } from "./components/live-indicator";

const capabilities = [
  {
    number: "01",
    title: "Tournament production",
    description: "Match days, tournament schedules, show flow, and the people behind every round.",
  },
  {
    number: "02",
    title: "Broadcast direction",
    description: "A tight live rundown that brings together matches, desk segments, casters, and storylines.",
  },
  {
    number: "03",
    title: "Game feeds & observing",
    description: "In-game perspectives and match action, brought into the broadcast at the right moment.",
  },
  {
    number: "04",
    title: "Live broadcast",
    description: "A polished, reliable show for streaming audiences, arena screens, or both at once.",
  },
  {
    number: "05",
    title: "On-air graphics",
    description: "Scores, brackets, lower thirds, and transitions that keep every viewer in the game.",
  },
  {
    number: "06",
    title: "Talent & show flow",
    description: "Casters, desk segments, player moments, and match transitions—all on the same page.",
  },
];

const approach = [
  {
    number: "01",
    title: "Map the competition",
    description: "I get to know your game, tournament format, audience, and what the show needs to deliver.",
  },
  {
    number: "02",
    title: "Build the broadcast",
    description: "Match schedules, talent, game feeds, graphics, and cues come together in one clear rundown.",
  },
  {
    number: "03",
    title: "Go live, stay sharp",
    description: "I call the show, follow the action, and adapt as the competition unfolds.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Olofmeister Productions home">
          <span className="wordmark-mark" aria-hidden="true">O.</span>
          <span className="wordmark-name">OLOFMEISTER<br />PRODUCTIONS</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#capabilities">What I do</a>
          <a href="#approach">How I work</a>
          <LiveIndicator />
          <a className="nav-contact" href="#contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </nav>
        <span className="header-index">ESPORTS LIVE PRODUCTION<br />STOCKHOLM / HYBRID</span>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-image" role="img" aria-label="An esports tournament stage lit up for live competition" />
        <div className="hero-shade" />
        <div className="hero-topline">
          <span>ESPORTS LIVE PRODUCTION</span>
          <span>STOCKHOLM · HYBRID</span>
        </div>
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-dot" /> BUILT FOR THE BIG STAGE</p>
          <h1 id="hero-title">The game<br /><em>goes live.</em></h1>
          <div className="hero-bottom">
            <p>I produce esports broadcasts that bring<br />the match, the players, and the crowd together.</p>
            <a className="circle-link" href="#capabilities" aria-label="Explore live production capabilities">
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <span className="hero-caption">FROM THE SERVER TO THE STAGE</span>
        <span className="hero-counter">ON AIR <span>·</span> ALL IN</span>
      </section>

      <div className="ticker" aria-label="Tournament, broadcast, production, live">
        <div className="ticker-track" aria-hidden="true">
          {[0, 1, 2, 3].map((item) => (
            <span className="ticker-group" key={item}>
              TOURNAMENT <i>✳</i> BROADCAST <i>✳</i> PRODUCTION <i>✳</i> LIVE <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section className="capabilities-section section-shell" id="capabilities">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark-eyebrow"><span className="eyebrow-dot" /> ESPORTS, END TO END</p>
            <h2>Every match.<br /><em>One show.</em></h2>
          </div>
          <p className="section-aside">From match lobby<br />to final frame.</p>
        </div>

        <div className="live-visual" role="img" aria-label="A backlit gaming keyboard, ready for a live match">
          <div className="live-visual-topline"><span>PRE-SHOW CHECK</span><span>SIGNAL READY</span></div>
          <p>Before the countdown,<br /><em>everything in sync.</em></p>
          <span className="live-visual-caption">GAME FEED · GRAPHICS · COMMS · SHOW CALL</span>
        </div>

        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article className="capability-card" key={capability.number}>
              <span className="capability-number">{capability.number}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>
        <a className="text-link" href="#contact">Tell us about your tournament <span aria-hidden="true">↗</span></a>
      </section>

      <section className="about-section" id="approach">
        <div className="about-mark" aria-hidden="true">O.</div>
        <div className="approach-layout">
          <div className="about-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> CALM IN THE CHAOS</p>
            <h2>Competition<br />moves <em>fast.</em></h2>
            <p className="about-description">I bring match operations, game feeds, talent, and show direction together—so the broadcast stays sharp, even when the game doesn&apos;t go to plan.</p>
            <a className="text-link text-link--light" href="#contact">Let&apos;s talk esports <span aria-hidden="true">↗</span></a>
          </div>
          <div className="approach-steps">
            {approach.map((step) => (
              <article className="approach-step" key={step.number}>
                <span className="approach-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <span className="approach-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <p className="eyebrow dark-eyebrow"><span className="eyebrow-dot" /> GOT A TOURNAMENT COMING UP?</p>
        <div className="contact-row">
          <h2>Let&apos;s make<br />it <em>live.</em></h2>
          <a className="contact-link" href="mailto:hello@olofmeisterproductions.com">
            <span>Tell us about your tournament</span>
            <span className="contact-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-mark" aria-hidden="true">O.</span>
          <span className="wordmark-name">OLOFMEISTER<br />PRODUCTIONS</span>
        </a>
        <span>ESPORTS. ON AIR. ALL IN.</span>
        <a href="mailto:hello@olofmeisterproductions.se">SAY HELLO ↗</a>
        <span>© {new Date().getFullYear()} OLOFMEISTER PRODUCTIONS</span>
      </footer>
    </main>
  );
}
