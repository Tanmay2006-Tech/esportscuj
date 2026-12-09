"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Games", href: "#games", id: "games" },
  { label: "Tournaments", href: "#tournaments", id: "tournaments" },
  { label: "Results", href: "#results", id: "results" },
  { label: "About", href: "#about", id: "about" },
];

export default function SiteHeader() {
  const menuRef = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0.08 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const targets = links
      .map((link) => document.getElementById(link.id))
      .filter((target): target is HTMLElement => target !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0, rootMargin: "-24% 0px -64% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const openMenu = () => {
    menuRef.current?.showModal();
    setMenuOpen(true);
  };
  const closeMenu = () => {
    menuRef.current?.close();
    setMenuOpen(false);
  };

  return (
    <header className={`site-header${scrolled ? " is-solid" : ""}`}>
      <a className="site-header__brand" href="#home" aria-label="CUJ Esports home">
        <Image
          src="/img/logo-esports-cuj.png"
          alt=""
          width={42}
          height={42}
          priority
        />
        <span>CUJ <b>ESPORTS</b></span>
      </a>

      <nav className="site-nav" aria-label="Main navigation">
        {links.map((link) => (
          <a
            className={active === link.id ? "is-active" : undefined}
            aria-current={active === link.id ? "location" : undefined}
            href={link.href}
            key={link.label}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a className="site-header__register" href="/registration">
        <span>Registration</span><b aria-hidden="true">↗</b>
      </a>

      <button
        className="menu-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        aria-expanded={menuOpen}
        onClick={openMenu}
      >
        <span>Menu</span>
        <span className="menu-trigger__mark" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>

      <dialog
        className="mobile-menu"
        id="mobile-menu"
        ref={menuRef}
        aria-labelledby="mobile-menu-title"
        onClose={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === menuRef.current) closeMenu();
        }}
      >
        <div className="mobile-menu__head">
          <p className="mobile-menu__title" id="mobile-menu-title">
            Navigate
          </p>
          <button className="mobile-menu__close" onClick={closeMenu} type="button">
            <span>Close</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {links.map((link, index) => (
            <a
              href={link.href}
              key={link.label}
              onClick={closeMenu}
              className={active === link.id ? "is-active" : undefined}
            >
              <span className="mobile-menu__number">0{index + 1}</span>
              {link.label}
              <span className="mobile-menu__arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
        <a className="mobile-menu__registration" href="/registration" onClick={closeMenu}>
          <span>Check tournament registration</span><b aria-hidden="true">↗</b>
        </a>
        <p className="mobile-menu__foot">E-Sports Club · Central University of Jammu</p>
      </dialog>
    </header>
  );
}
