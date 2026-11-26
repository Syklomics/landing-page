import HeroGraph from "./HeroGraph";

export default function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero-inner">
        <div>
          <div className="hero-eyebrow">Hemoglobinopathy · Drug Discovery</div>

          <h1 className="hero-headline">
            Drug discovery,<br />
            finally <span className="hl-accent">intentional.</span>
          </h1>

          <p className="hero-sub">
            Mapping the biology of sickle cell disease to find the next disease-modifying treatment —
            built by someone who lives with it.
          </p>

          <div className="hero-actions">
            <a href="#platform" className="btn-primary">Explore the Platform</a>
            <a href="#science" className="btn-ghost">Our Science</a>
          </div>
        </div>

        <HeroGraph />
      </div>

      <div className="hero-stats">
        <div className="hero-stat">
          <div className="hs-num">300,000</div>
          <div className="hs-label">Births with SCD annually</div>
        </div>
        <div className="hero-stat">
          <div className="hs-num">75%</div>
          <div className="hs-label">Born in sub-Saharan Africa</div>
        </div>
        <div className="hero-stat">
          <div className="hs-num">1</div>
          <div className="hs-label">Disease-modifying drug available</div>
        </div>
      </div>
    </header>
  );
}
