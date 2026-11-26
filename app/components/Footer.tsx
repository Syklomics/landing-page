import Image from "next/image";

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-logo-area">
            <Image
              src="/brand/syklomics-logo.png"
              alt="Syklomics Biotechnology"
              width={1971}
              height={770}
            />
            <div className="footer-tagline">
              Making drug discovery intentional — one omics layer at a time.
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#platform">Platform</a></li>
                <li><a href="#science">Science</a></li>
                <li><a href="#team">Team</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Partners</h4>
              <ul>
                <li><a href="#contact">Pharma Co-Development</a></li>
                <li><a href="#contact">Data Licensing</a></li>
                <li><a href="#contact">Clinical Sites</a></li>
                <li><a href="#contact">Investors</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Use</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            © 2026 Syklomics Biotechnology Ltd. All rights reserved. Incorporated in Nigeria.
          </div>
          <div className="footer-locs">Bristol, UK · Ibadan, Nigeria</div>
        </div>
      </div>
    </footer>
  );
}
