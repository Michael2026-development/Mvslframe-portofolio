export default function ProjectsBento() {
  return (
    <section id="story" tabIndex={-1} className="ea-sec ea-story" aria-label="Projects">
        <div className="ea-wrap">
          <div className="ea-center-head" data-rv="">
            <p className="ea-eyebrow"><span className="ea-w" style={{ '--i': '0' }}>MY</span> <span className="ea-w" style={{ '--i': '1' }}>STORY</span> <span className="ea-w ea-bluew" style={{ '--i': '2' }}>TELLING</span> </p>
            <h2 className="ea-h2 ea-center"><span className="ea-w" style={{ '--i': '3' }}>Every</span> <span className="ea-w" style={{ '--i': '4' }}>project</span> <br/><span className="ea-w" style={{ '--i': '5' }}>tells</span> <span className="ea-w" style={{ '--i': '6' }}>a</span> <span className="ea-w" style={{ '--i': '7' }}>story</span> </h2>
          </div>
          <div className="ea-bento">
            <div className="ea-col">
              <article className="ea-bcard ea-b1" data-rv="">
                <span className="ea-label"><svg viewBox="0 0 24 24" width="8" height="8" fill="currentColor" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg> Play Video</span>
                <div className="ea-pile" aria-hidden="true">
                  <img src="/assets/a4.webp" alt="" width="150" height="150" />
                  <img src="/assets/b2.webp" alt="" width="150" height="150" />
                  <img src="/assets/a6.webp" alt="" width="150" height="150" />
                  <span className="ea-tag ea-blue ea-t9">@karsalabs</span>
                </div>
                <h3 className="ea-h4">Project 01 — Connect, Create, Ship</h3>
                <p className="ea-small">A storefront that lets makers sell a piece of their story, designed and built end to end.</p>
                <a className="ea-chipbtn" href="mailto:mvslframe.12110626@gmail.com">How it works?</a>
              </article>
              <article className="ea-bcard ea-img" data-rv="">
                <div className="ea-photo"><img src="/assets/c2.webp" alt="Project 03 — pop-art campaign" width="550" height="300" /></div>
                <h3 className="ea-h4">Project 03 — Spin Your Idea into Gold</h3>
                <p className="ea-small">A launch campaign where the brand, the site and the motion came from one desk.</p>
                <a className="ea-chipbtn" href="mailto:mvslframe.12110626@gmail.com">See the case</a>
              </article>
            </div>
            <div className="ea-col ea-col-r">
              <article className="ea-bcard ea-img" data-rv="">
                <div className="ea-photo ea-blueph"><img src="/assets/c1.webp" alt="Project 02 — eye illustration" width="550" height="300" /></div>
                <h3 className="ea-h4">Project 02 — Where Design Breathes Code</h3>
                <p className="ea-small">A design system that ships as React components, so the mock-up and the product never drift.</p>
                <a className="ea-chipbtn" href="mailto:mvslframe.12110626@gmail.com">Read more</a>
              </article>
              <article className="ea-bcard ea-img" data-rv="">
                <div className="ea-photo" style={{ background: '#0f766e' }}><img src="/assets/c7.webp" alt="Project 04 — personal brand identity kit" width="550" height="300" /></div>
                <h3 className="ea-h4">Project 04 — Personal Identity System</h3>
                <p className="ea-small">A tactile brand kit crafted by Mvslframe — monogram, print collateral, swatches, and sticker system for a solo founder.</p>
                <a className="ea-chipbtn" href="mailto:mvslframe.12110626@gmail.com">Explore kit</a>
              </article>
            </div>
          </div>
        </div>
      </section>
  );
}
