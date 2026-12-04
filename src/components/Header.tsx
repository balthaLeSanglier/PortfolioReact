import React from 'react';
import { useMediaQuery } from '@mui/material';
import { push as Menu } from 'react-burger-menu';
import '../styles/Header.css';

const navigation = [
  { href: '#Portrait', label: 'À propos' },
  { href: '#Techs', label: 'Technologies' },
  { href: '#Projects', label: 'Projets' },
  { href: '#ComptencyTable', label: 'Compétences' },
];

const Header: React.FC = () => {
  const desktop = useMediaQuery('(min-width:1000px)');

  return (
    <>
      <header className="siteHeader">
        <div className="siteHeaderInner">
          <a className="brand" href="#Portrait" aria-label="Balthazar Muhlstein, accueil">
            <svg className="brandSignal" viewBox="0 0 48 48" role="img" aria-label="Signal">
              <path d="M5 25h8l5-12 8 23 6-16 4 5h7" />
              <circle cx="42" cy="25" r="3" />
            </svg>
            <span className="brandText">
              <span className="brandName">Balthazar <strong>Muhlstein</strong></span>
              <span className="brandCaption">Développement <i /> Télécommunications</span>
            </span>
          </a>

          {desktop && (
            <nav className="mainNavigation" aria-label="Navigation principale">
              {navigation.map(({ href, label }) => (
                <a key={href} href={href}>{label}</a>
              ))}
              <a className="contactLink" href="#Contact">Contact <span aria-hidden="true">↗</span></a>
            </nav>
          )}
        </div>
      </header>

      {!desktop && (
        <Menu pageWrapId="page-wrap" outerContainerId="outer-container" right>
          {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          <a href="#Contact">Me contacter</a>
        </Menu>
      )}
    </>
  );
};

export default Header;
