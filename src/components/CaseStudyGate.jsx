export default function CaseStudyGate() {
  return (
    <section className="ea-sec ea-gate" id="gate" tabIndex={-1} aria-label="Featured case">
        <div className="ea-wrap">
          <div className="ea-gate-head" data-rv="">
            <p className="ea-eyebrow"><span className="ea-w" style={{ '--i': '0' }}>CASE</span> <span className="ea-w" style={{ '--i': '1' }}>STUDY</span> <span className="ea-w" style={{ '--i': '2' }}>BY</span> <span className="ea-w" style={{ '--i': '3' }}>MVSLFRAME</span> </p>
            <h2 className="ea-h2"><span className="ea-w" style={{ '--i': '4' }}>Gateway</span> <span className="ea-w" style={{ '--i': '5' }}>to</span> <br/><span className="ea-w" style={{ '--i': '6' }}>the</span> <span className="ea-w" style={{ '--i': '7' }}>work</span> <span className="ea-w" style={{ '--i': '8' }}>itself.</span> </h2>
            <span className="ea-tag ea-ink ea-pop ea-t5">@mvslframe</span>
          </div>
          <div className="ea-banner" id="banner" data-rv="">
            <img src="/assets/gate.webp" alt="Project 01 — campaign portrait" width="1400" height="560" className="on" draggable={false} />
            <img src="/assets/muse.webp" alt="" width="1400" height="560" draggable={false} />
            <img src="/assets/meet.webp" alt="" width="1400" height="560" draggable={false} />
            <span className="ea-switch" aria-hidden="true"><i></i><i></i></span>
            <span className="ea-more" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01"/></svg></span>
            <a className="ea-watch" href="mailto:mvslframe.12110626@gmail.com"><svg viewBox="0 0 24 24" width="9" height="9" fill="currentColor" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>Watch</a>
            <div className="ea-arrows">
              <button type="button" aria-label="Previous picture" id="bannerPrev"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg></button>
              <button type="button" aria-label="Next picture" id="bannerNext"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 6l6 6-6 6"/></svg></button>
            </div>
          </div>
        </div>
      </section>
  );
}
