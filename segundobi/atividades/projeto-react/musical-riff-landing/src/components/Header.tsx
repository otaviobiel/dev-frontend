import { useEffect, useState } from "react";
import Button from "./Button";

const links = [
  ["Início", "#hero"],
  ["Soluções", "#solution"],
  ["Depoimentos", "#testimonials"],
  ["Planos", "#pricing"],
  ["Contato", "#contact"],
];

export default function Header() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = showMobileMenu ? "hidden" : "auto";
    return () => { document.documentElement.style.overflow = "auto"; };
  }, [showMobileMenu]);

  const closeMenu = () => setShowMobileMenu(false);

  return (
    <header className="site-header">
      <nav className="container nav-bar" aria-label="Navegação principal">
        <a className="brand" href="#hero" onClick={closeMenu} aria-label="Musical Riff - início">
          <span className="brand-mark">♫</span>
          <span>Musical<span className="brand-accent">Riff</span></span>
        </a>
        <ul className="desktop-nav">
          {links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul>
        <a className="header-cta" href="#contact"><Button text="Vamos conversar" /></a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={showMobileMenu ? "Fechar menu" : "Abrir menu"}
          aria-expanded={showMobileMenu}
          onClick={() => setShowMobileMenu((current) => !current)}
        >
          {showMobileMenu ? "✕" : "☰"}
        </button>
      </nav>
      {showMobileMenu && (
        <div className="mobile-menu">
          <ul>
            {links.map(([label, href]) => (
              <li key={href}><a href={href} onClick={closeMenu}>{label}</a></li>
            ))}
          </ul>
          <a href="#contact" onClick={closeMenu}><Button text="Fale com a gente" /></a>
        </div>
      )}
    </header>
  );
}
