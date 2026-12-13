
import React, { useState, useEffect } from "react";
import {
  House,
  Feather,
  Headphones,
  MicVocal,
  UserRound,
} from "lucide-react";

const links = [
  { id: "home", label: "Home", icon: House },
  { id: "writings", label: "Writings", icon: Feather },
  { id: "music", label: "Music", icon: Headphones },
  { id: "live", label: "Live", icon: MicVocal },
  { id: "artist", label: "Artist", icon: UserRound },
];

export default function MobileNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY + window.innerHeight * 0.35;
      let current = "home";

      links.forEach(({ id }) => {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top +
            window.scrollY <= position
        ) {
          current = id;
        }
      });

      setActive(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="mobile-bottom-nav"
      aria-label="Mobile navigation"
    >
      {links.map(({ id, label, icon: Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          className={active === id ? "active" : ""}
          aria-current={active === id ? "location" : undefined}
          onClick={() => setActive(id)}
        >
          <span className="mobile-nav-icon">
            <Icon size={21} strokeWidth={1.6} />
          </span>

          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
