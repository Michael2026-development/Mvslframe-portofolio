export default function HeroStage() {
  return (
    <section className="ea-stage" id="stage1" style={{ height: 'calc(100svh * 3.4)' }} aria-label="Introduction">
        <div className="ea-pin" id="pin1" style={{ height: '100svh' }}>
          <div className="ea-hero" id="hero">
            <h1 className="ea-h1"><span className="ea-w" style={{ '--i': '0' }}>A</span> <span className="ea-w" style={{ '--i': '1' }}>place</span> <span className="ea-w" style={{ '--i': '2' }}>to</span> <span className="ea-w" style={{ '--i': '3' }}>display</span> <br/><span className="ea-w" style={{ '--i': '4' }}>my</span> <span className="ea-w" style={{ '--i': '5' }}>masterpieces.</span> </h1>
            <div className="ea-hero-foot">
              <p className="ea-fade" style={{ '--d': '1.9s' }}>Mvslframe designs and builds interfaces, and pins every piece of it to this wall.</p>
              <div className="ea-btns ea-fade" style={{ '--d': '2.05s' }}>
                <a className="ea-btn" href="mailto:mvslframe.12110626@gmail.com">Work with me</a>
                <a className="ea-ghost" href="#work" data-stage-p="0.72">Read more</a>
              </div>
            </div>
          </div>
          <span className="ea-tag ea-t1 ea-blue">@karsalabs</span>
          <span className="ea-tag ea-t2 ea-mint">@nara.co</span>
          <div className="ea-show" id="work">
            <p className="ea-eyebrow"><span className="ea-w" style={{ '--i': '0' }}>SELECTED</span> <span className="ea-w" style={{ '--i': '1' }}>WORK</span> </p>
            <h2 className="ea-h2 ea-big"><span className="ea-w" style={{ '--i': '2' }}>Design,</span> <span className="ea-w" style={{ '--i': '3' }}>build,</span> <br/><span className="ea-w ea-red" style={{ '--i': '4' }}>&amp;</span> <span className="ea-w ea-red" style={{ '--i': '5' }}>ship</span> <span className="ea-w ea-red" style={{ '--i': '6' }}>products</span> <br/><span className="ea-w" style={{ '--i': '7' }}>from</span> <span className="ea-w" style={{ '--i': '8' }}>one</span> <span className="ea-w" style={{ '--i': '9' }}>desk.</span> </h2>
            <p className="ea-body ea-wrapp"><span className="ea-w" style={{ '--i': '9' }}>One</span> <span className="ea-w" style={{ '--i': '10' }}>person</span> <span className="ea-w" style={{ '--i': '11' }}>across</span> <span className="ea-w" style={{ '--i': '12' }}>product</span> <span className="ea-w" style={{ '--i': '13' }}>design</span> <span className="ea-w" style={{ '--i': '14' }}>and</span> <span className="ea-w" style={{ '--i': '15' }}>front-end,</span> <span className="ea-w" style={{ '--i': '16' }}>so</span> <span className="ea-w" style={{ '--i': '17' }}>an</span> <span className="ea-w" style={{ '--i': '18' }}>idea</span> <span className="ea-w" style={{ '--i': '19' }}>goes</span> <span className="ea-w" style={{ '--i': '20' }}>from</span> <span className="ea-w" style={{ '--i': '21' }}>frame</span> <span className="ea-w" style={{ '--i': '22' }}>to</span> <span className="ea-w" style={{ '--i': '23' }}>production</span> <span className="ea-w" style={{ '--i': '24' }}>without</span> <span className="ea-w" style={{ '--i': '25' }}>a</span> <span className="ea-w" style={{ '--i': '26' }}>hand-off.</span> </p>
            <div className="ea-btns ea-late">
              <a className="ea-btn" href="mailto:mvslframe.12110626@gmail.com">Start a project</a>
              <a className="ea-ghost" href="#story">Read more</a>
            </div>
          </div>
          <span className="ea-tag ea-t3 ea-redtag">@solisco</span>
          <span className="ea-tag ea-t4 ea-ink">@karsalabs</span>
          <div className="ea-updown" aria-hidden="true"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 10l6 6 6-6"/></svg></div>
          <div className="ea-deck" id="heroDeck" aria-hidden="true">
            <div className="ea-card ea-c1"><img src="/assets/b2.webp" alt="" width="260" height="282" draggable={false} /></div>
            <div className="ea-card ea-c1"><img src="/assets/archive.webp" alt="" width="260" height="282" draggable={false} /></div>
            <div className="ea-card ea-c1"><img src="/assets/a3.webp" alt="" width="260" height="282" draggable={false} /></div>
            <div className="ea-card ea-c1"><img src="/assets/a4.webp" alt="" width="260" height="282" draggable={false} /></div>
            <div className="ea-card ea-c1"><img src="/assets/a2.webp" alt="" width="260" height="282" draggable={false} /></div>
            <div className="ea-card ea-c1"><img src="/assets/muse.webp" alt="" width="260" height="282" draggable={false} /></div>
            <div className="ea-card ea-c1"><img src="/assets/a6.webp" alt="" width="260" height="282" draggable={false} /></div>
            <div className="ea-card ea-c1"><img src="/assets/a1.webp" alt="" width="260" height="282" draggable={false} /></div>
          </div>
        </div>
      </section>
  );
}
