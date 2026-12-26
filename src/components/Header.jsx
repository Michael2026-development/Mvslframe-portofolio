export default function Header() {
  return (
    <header className="ea-nav" id="eaNav">
        <a className="ea-brand" href="#eaRoot" aria-label="Mvslframe, home"><span className="ea-logo"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 19c1-6 4-10 9-12M14 7c-1 3-1 6 1 8M14 7c3-1 5 0 6 2M14 7c-2-2-5-2-7 0M14 7c0-2 1-3 3-4"/></svg></span>Mvslframe</a>
        <nav className="ea-links" id="eaNavLinks" aria-label="Main">
          <span className="ea-nav-pill" id="navPill" aria-hidden="true"></span>
          <a className="ea-link" href="#gate" style={{ '--ni': '0' }}>Get Started</a>
          <a className="ea-link" href="#story" style={{ '--ni': '1' }}><i className="ea-dot" aria-hidden="true"></i>Start a project</a>
          <a className="ea-link" href="#pricing" style={{ '--ni': '2' }}>Pricing</a>
          <a className="ea-link" href="#contact" style={{ '--ni': '3' }}>Contact</a>
          <a className="ea-link" href="#stage2" data-stage-p="0.74" style={{ '--ni': '4' }}>Process</a>
          <a className="ea-link" href="#archive" style={{ '--ni': '5' }}>Archive</a>
        </nav>
        <div className="ea-tools">
          <a className="ea-round" href="#contact" aria-label="Go to Contact"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20c1-4 4-6 7-6s6 2 7 6"/></svg></a>
          <button type="button" className="ea-round ea-theme-btn" id="themeBtn" aria-label="Dark theme" aria-pressed="false">
            <svg className="ea-ico-sun" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
            <svg className="ea-ico-moon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
          </button>
          <button type="button" className="ea-round ea-menu-btn" id="menuBtn" popoverTarget="eaMobileMenu" popoverTargetAction="toggle" aria-controls="eaMobileMenu" aria-label="Open navigation menu">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>
          </button>
          <nav id="eaMobileMenu" className="ea-mmenu" popover="auto" aria-label="Mobile navigation">
            <a className="ea-mlink" href="#gate">Get Started</a>
            <a className="ea-mlink" href="#story"><i className="ea-dot" aria-hidden="true"></i>Start a project</a>
            <a className="ea-mlink" href="#pricing">Pricing</a>
            <a className="ea-mlink" href="#contact">Contact</a>
            <a className="ea-mlink" href="#stage2" data-stage-p="0.74">Process</a>
            <a className="ea-mlink" href="#archive">Archive</a>
          </nav>
        </div>
        <span className="ea-nav-progress" id="navProgress" aria-hidden="true"></span>
      </header>
  );
}
