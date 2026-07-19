"use client";

import Image from "next/image";
import { useState } from "react";
import { marketplaceUrl } from "../../content/setup";
import { pitchNav } from "../../content/pitch";

export function PitchNav() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="pitch-header">
      <nav className="pitch-nav" aria-label="Pitch navigation">
        <a className="pitch-brand" href="#top" aria-label="AI CodeSensei pitch home" onClick={closeMenu}>
          <Image src="/product-icon.svg" alt="" width={32} height={32} priority />
          <span>AI CodeSensei</span>
        </a>

        <div className="pitch-nav-links">
          {pitchNav.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </div>

        <a className="pitch-nav-cta" href={marketplaceUrl} target="_blank" rel="noreferrer">Explore product <span aria-hidden="true">↗</span></a>

        <button
          className="pitch-menu-button"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="pitch-mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span /><span />
        </button>

        <div className={`pitch-mobile-menu${open ? " is-open" : ""}`} id="pitch-mobile-menu">
          {pitchNav.map((item) => <a href={item.href} key={item.href} onClick={closeMenu}>{item.label}</a>)}
          <a className="pitch-mobile-marketplace" href={marketplaceUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>Explore on Marketplace <span>↗</span></a>
        </div>
      </nav>
    </header>
  );
}
