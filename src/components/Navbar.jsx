import { schoolInfo } from '../data/siteContent';
import { SchoolLogo } from './SchoolLogo';

const NAV_ITEMS = [
  { label: 'Letter', href: '#christmas-message' },
  { label: 'Memories', href: '#school-memories' },
  { label: 'Families', href: '#parents-family' },
  { label: 'Celebration', href: '#christmas-celebration' },
  { label: 'Blessings', href: '#final-greeting' },
];

export function Navbar() {
  return (
    <header className="site-nav" id="top">
      <div className="container site-nav-inner">
        <a href="#top" className="nav-brand">
          <SchoolLogo />
          <span className="nav-brand-text">
            <span className="nav-brand-name">{schoolInfo.name}</span>
            <span className="nav-brand-tag">{schoolInfo.subtitle}</span>
          </span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
