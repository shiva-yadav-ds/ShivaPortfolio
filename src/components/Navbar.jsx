import React, { useEffect, useRef, useState } from "react";
import { nav, profile } from "../content";
import { DownloadIcon, Out } from "./UI";
import resume from "../assets/Resume.pdf";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);

  // The page is scroll-locked while the menu is open, so close it first and
  // scroll on the next frame; otherwise the jump lands short of the section.
  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      history.pushState(null, "", `#${id}`);
      target.scrollIntoView({ block: "start" });
      target.querySelector("h2")?.focus?.({ preventScroll: true });
    });
  };

  useEffect(() => {
    // #top (the hero) is observed too, so scrolling back up clears the highlight.
    const sections = ["top", ...nav.map(([id]) => id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id === "top" ? "" : entry.target.id);
        }),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 860 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <nav className="nav wrap" aria-label="Main">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <path d="M2 18 20 4" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="6" cy="6.5" r="2.6" fill="var(--cobalt)" />
            <rect x="13.4" y="13.4" width="4.4" height="4.4" transform="rotate(45 15.6 15.6)" fill="var(--amber)" />
          </svg>
          Shiva Yadav
        </a>
        <ul className="nav-links">
          {nav.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "true" : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-small nav-resume" href={resume} download="Shiva-Yadav-Resume.pdf">
          Résumé <DownloadIcon />
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="menu-glyph" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <ul className="wrap">
          {nav.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={(e) => go(e, id)}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href={resume} download="Shiva-Yadav-Resume.pdf" onClick={() => setOpen(false)}>
              Download résumé <DownloadIcon />
            </a>
          </li>
        </ul>
        <div className="wrap menu-contact">
          <a className="u-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <Out className="u-link" href={profile.github}>GitHub</Out>
          <Out className="u-link" href={profile.linkedin}>LinkedIn</Out>
        </div>
      </div>
    </header>
  );
}
