import { legalLinks, primaryNavLinks, secondaryNavLinks } from '../data';

function FullScreenMenuRow() {
  return (
    <>
      <ul className="fs-menu-nav-row">
        {primaryNavLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      <ul className="fs-menu-nav-row">
        {secondaryNavLinks.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <a href={link.href} id={link.id} style={link.style}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function FullScreenMenuLegal() {
  return (
    <ul className="fs-menu-legal">
      {legalLinks.map((link) => (
        <li key={`${link.href}-${link.label}`}>
          <a href={link.href}>{link.label}</a>
        </li>
      ))}
    </ul>
  );
}

export function FullScreenMenu() {
  return (
    <div className="fs-menu" id="fs-menu">
      <div className="fs-menu-surface">
        <div className="fs-menu-top">
          <div className="fs-menu-logo">
            <img src="media/blacklogo.svg" alt="Digital Comets" />
          </div>
          <div className="fs-menu-nav-container">
            <FullScreenMenuRow />
          </div>
          <FullScreenMenuLegal />
        </div>
        <div className="fs-menu-bottom" />
      </div>
    </div>
  );
}
