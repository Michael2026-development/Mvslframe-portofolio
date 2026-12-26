export default function PricingSection() {
  return (
    <section id="pricing" tabIndex={-1} className="ea-sec ea-price" aria-label="Pricing">
        <div className="ea-wrap ea-price-grid">
          <div data-rv="">
            <span className="ea-eye"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 6 9-6"/></svg></span>
            <h2 className="ea-h3"><span className="ea-w" style={{ '--i': '0' }}>Engagements</span> </h2>
            <p className="ea-small ea-wrapp"><span className="ea-w" style={{ '--i': '1' }}>Hire</span> <span className="ea-w" style={{ '--i': '2' }}>Mvslframe</span> <span className="ea-w" style={{ '--i': '3' }}>by</span> <span className="ea-w" style={{ '--i': '4' }}>the</span> <span className="ea-w" style={{ '--i': '5' }}>month,</span> <span className="ea-w" style={{ '--i': '6' }}>the</span> <span className="ea-w" style={{ '--i': '7' }}>quarter</span> <span className="ea-w" style={{ '--i': '8' }}>or</span> <span className="ea-w" style={{ '--i': '9' }}>the</span> <span className="ea-w" style={{ '--i': '10' }}>year.</span> <span className="ea-w" style={{ '--i': '11' }}>Every</span> <span className="ea-w" style={{ '--i': '12' }}>plan</span> <span className="ea-w" style={{ '--i': '13' }}>is</span> <span className="ea-w" style={{ '--i': '14' }}>design</span> <span className="ea-w" style={{ '--i': '15' }}>and</span> <span className="ea-w" style={{ '--i': '16' }}>front-end</span> <span className="ea-w" style={{ '--i': '17' }}>in</span> <span className="ea-w" style={{ '--i': '18' }}>one.</span> </p>
          </div>
          <div className="ea-plans" data-rv="">
            <div className="ea-plan ea-p1"><small>Monthly</small><b><sup>$</sup>9<small>.9k</small></b><em>One product, one month</em></div>
            <div className="ea-plan ea-p2"><small>Quarterly</small><span className="ea-pop-pill">Popular</span><b><sup>$</sup>12<small>.9k</small></b><em>Regular monthly payment</em></div>
            <div className="ea-plan ea-p3"><small>Annually</small><b><sup>$</sup>19<small>.9k</small></b><em>A standing design partner</em></div>
          </div>
        </div>
      </section>
  );
}
