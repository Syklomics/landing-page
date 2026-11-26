// The knowledge-graph illustration from the pitch deck cover:
// a highlighted drug → target → pathway → phenotype path through the wider network.
export default function HeroGraph() {
  return (
    <svg className="hero-graph" viewBox="0 0 720 900" aria-hidden="true">
      <g stroke="#3D0D2B" strokeOpacity="0.1" strokeWidth="1.2" fill="none">
        <path d="M110 90 L300 62 L515 110 L650 205" />
        <path d="M300 62 L410 128 L515 110" />
        <path d="M110 90 L80 300 L80 430" />
        <path d="M80 430 L230 470 L410 128" />
        <path d="M650 205 L620 360 L680 545" />
        <path d="M620 360 L570 625 L660 805" />
        <path d="M80 600 L150 705 L255 845" />
        <path d="M255 845 L480 865 L660 805" />
        <path d="M80 600 L230 470" />
        <path d="M570 625 L480 865" />
      </g>
      <g stroke="rgba(208,16,112,0.3)" strokeWidth="1.2" fill="none">
        <path d="M180 255 L110 90" />
        <path d="M180 255 L80 430" />
        <path d="M410 385 L410 128" />
        <path d="M410 385 L620 360" />
        <path d="M325 595 L230 470" />
        <path d="M325 595 L150 705" />
        <path d="M545 745 L570 625" />
        <path d="M545 745 L480 865" />
      </g>
      <g fill="#3D0D2B" fillOpacity="0.25">
        <circle cx="110" cy="90" r="5" />
        <circle cx="300" cy="62" r="4" />
        <circle cx="515" cy="110" r="5" />
        <circle cx="650" cy="205" r="4" />
        <circle cx="410" cy="128" r="3.5" />
        <circle cx="80" cy="300" r="3.5" />
        <circle cx="80" cy="430" r="5" />
        <circle cx="230" cy="470" r="4" />
        <circle cx="620" cy="360" r="5" />
        <circle cx="680" cy="545" r="4" />
        <circle cx="570" cy="625" r="4.5" />
        <circle cx="80" cy="600" r="4" />
        <circle cx="150" cy="705" r="4.5" />
        <circle cx="255" cy="845" r="4" />
        <circle cx="480" cy="865" r="4.5" />
        <circle cx="660" cy="805" r="4" />
      </g>
      <path d="M180 255 L410 385 L325 595 L545 745" fill="none" stroke="#D01070" strokeWidth="2.6" />
      <circle cx="180" cy="255" r="12" fill="#FFFFFF" stroke="#D01070" strokeWidth="2.6" />
      <circle cx="410" cy="385" r="12" fill="#FFFFFF" stroke="#D01070" strokeWidth="2.6" />
      <circle cx="325" cy="595" r="12" fill="#FFFFFF" stroke="#D01070" strokeWidth="2.6" />
      <circle cx="545" cy="745" r="30" fill="rgba(208,16,112,0.14)" />
      <circle cx="545" cy="745" r="14" fill="#3D0D2B" />
      <text x="205" y="238">DRUG</text>
      <text x="435" y="372">TARGET</text>
      <text x="295" y="600" textAnchor="end">PATHWAY</text>
      <text x="545" y="802" textAnchor="middle" className="is-accent">PHENOTYPE</text>
    </svg>
  );
}
