export default function CTA() {
  return (
    <div className="cta-wrap" id="contact">
      <div className="cta-inner">
        <div className="cta-label reveal">Get Involved</div>
        <h2 className="cta-title reveal reveal-delay-1">
          The next SCD breakthrough won&apos;t happen <em>by accident.</em>
        </h2>
        <p className="cta-body reveal reveal-delay-2">
          Whether you&apos;re a pharma partner, an investor, a clinician, or a patient — we want to hear from
          you. This platform is for the 100 million people living with hemoglobinopathies.
        </p>
        <div className="cta-actions reveal reveal-delay-3">
          <a href="mailto:fatima@syklomics.bio" className="btn-primary">Contact Us</a>
          <a href="#platform" className="btn-ghost">Learn More</a>
        </div>

        {/* The closing illustration from the pitch deck: an accidental path made intentional. */}
        <svg className="cta-path reveal" viewBox="0 0 1700 240" aria-hidden="true">
          <path
            d="M60 150 C 140 60, 200 220, 290 140 C 370 70, 340 200, 440 170 C 530 145, 500 60, 600 90 C 670 110, 680 170, 760 150"
            fill="none" stroke="#3D0D2B" strokeOpacity="0.3" strokeWidth="2.2" strokeDasharray="3 10" strokeLinecap="round"
          />
          <g fill="#3D0D2B" fillOpacity="0.25">
            <circle cx="150" cy="122" r="4.5" />
            <circle cx="290" cy="140" r="4.5" />
            <circle cx="440" cy="170" r="4.5" />
            <circle cx="600" cy="90" r="4.5" />
          </g>
          <path d="M760 150 C 850 130, 900 120, 1010 120 L1454 120" fill="none" stroke="#D01070" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M1436 106 L1458 120 L1436 134" fill="none" stroke="#D01070" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="760" cy="150" r="11" fill="#FFFFFF" stroke="#D01070" strokeWidth="2.6" />
          <circle cx="1010" cy="120" r="7" fill="#D01070" />
          <circle cx="1220" cy="120" r="7" fill="#D01070" />
          <circle cx="1560" cy="120" r="48" fill="none" stroke="rgba(208,16,112,0.35)" strokeWidth="2" />
          <circle cx="1560" cy="120" r="30" fill="none" stroke="rgba(208,16,112,0.6)" strokeWidth="2" />
          <circle cx="1560" cy="120" r="13" fill="#3D0D2B" />
          <text x="400" y="35" textAnchor="middle">HYDROXYUREA · FOUND BY ACCIDENT</text>
          <text x="1160" y="70" textAnchor="middle" className="is-accent">THE NEXT ONE · FOUND HERE</text>
        </svg>
      </div>
    </div>
  );
}
