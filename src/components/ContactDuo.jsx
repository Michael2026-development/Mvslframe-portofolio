export default function ContactDuo() {
  return (
    <section className="ea-sec ea-duo" id="contact" tabIndex={-1} aria-label="Get in touch">
        <div className="ea-wrap ea-duo-grid">
          <article className="ea-meet" data-rv="">
            <img src="/assets/meet.webp" alt="Portrait on magenta" width="590" height="650" />
            <div><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/></svg><h3 className="ea-h3">Meet<br/><span>me in person</span></h3><p className="ea-small">Coffee, a call or a workshop: Mvslframe is always happy to talk shop.</p><a className="ea-btn ea-btn-w" href="mailto:mvslframe.12110626@gmail.com">Let's Meet</a></div>
          </article>
          <article className="ea-arch" data-rv="">
            <img src="/assets/archive.webp" alt="Sculptural flower" width="575" height="650" />
            <div><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg><h3 className="ea-h3">Archive<br/>of new work</h3><p className="ea-small">Every case study, poster and experiment, filed in one place and kept up to date.</p><a className="ea-btn" href="#archive">Archives</a></div>
          </article>
        </div>
      </section>
  );
}
