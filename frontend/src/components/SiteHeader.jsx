import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { navigation } from "../routes.js";

function SiteHeader({ currentPath, navigateTo }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  function handleNavigate(event, path) {
    setMenuOpen(false);
    navigateTo(event, path);
  }

  return (
    <header className="site-header">
      <a
        className="wordmark"
        href="/"
        onClick={(event) => handleNavigate(event, "/")}
        aria-label="Fredrick Ogbodo, home"
      >
        FO<span>.</span>
      </a>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {navigation.map(({ label, path }) => (
          <a
            key={path}
            href={path}
            className={currentPath === path ? "is-active" : ""}
            aria-current={currentPath === path ? "page" : undefined}
            onClick={(event) => handleNavigate(event, path)}
          >
            {label}
          </a>
        ))}
        <a
          className="nav-cta"
          href="/contact"
          onClick={(event) => handleNavigate(event, "/contact")}
        >
          Let’s talk <ArrowUpRight size={15} />
        </a>
      </nav>
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  );
}

export default SiteHeader;
