import { footerLegalLinks, footerSocialLinks, primaryNavLinks } from '../data';
import { FooterClock } from './FooterClock';

function FooterLegalLinkLines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines[0]}
      <br />
      {lines[1]}
    </>
  );
}

export function FooterLinksGrid() {
  return (
    <div className="footer-links-grid">
      <div className="footer-col-connect">
        <p className="footer-col-title-large">/email address</p>
        <ul className="footer-link-list">
          <li>
            <a href="mailto:info@digitalcomets.com">info@digitalcomets.com</a>
          </li>
        </ul>
        <FooterClock clockId="ny-clock" />
      </div>

      <div className="footer-col-nav">
        <p className="footer-col-title-large">/navigation</p>
        <ul className="footer-link-list footer-link-list-uppercase">
          {primaryNavLinks.map((link) => (
            <li key={`${link.href}-${link.label}`}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </div>

      <div className="footer-col-social">
        <p className="footer-col-title-large">/connect</p>
        <ul className="footer-social-list">
          {footerSocialLinks.map((link) => (
            <li key={link.label}>
              <a className="footer-social-link" href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer-col-legal">
        <p className="footer-col-title-large">/legal</p>
        <ul className="footer-link-list footer-link-list-uppercase">
          {footerLegalLinks.map((link) => (
            <li key={link.label ?? link.lines?.join('-')}>
              <a href={link.href}>{link.lines ? <FooterLegalLinkLines lines={link.lines} /> : link.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer-col-clock footer-col-clock-mobile">
        <FooterClock clockClassName="footer-clock-time ny-clock" />
      </div>
    </div>
  );
}
