import { FooterCube } from './footer/FooterCube';
import { FooterLinksGrid } from './footer/FooterLinksGrid';
import { FooterNewsletter } from './footer/FooterNewsletter';
import { HeroHeading } from './shared/HeroHeading';

export function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="site-footer-inner">
        <div className="footer-hero-band">
          <HeroHeading />
        </div>

        <div className="footer-grid">
          <FooterLinksGrid />

          <div className="footer-bottom-grid">
            <FooterNewsletter />
          </div>

          <FooterCube />
        </div>

        <div className="footer-strip">
          <p className="footer-rights">&copy; 2026 Digital Comets. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
