
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", url: "/#home" },
    { name: "Writings", url: "/#writings" },
    { name: "Music", url: "/#music" },
    { name: "Live", url: "/#live" },
    { name: "The Artist", url: "/#artist" },
  ];

  return (
    <header className="navbar">
      <Link
        to="/"
        className="brand"
        onClick={() => {
          setOpen(false);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        EXILED<span>UTOPIA.</span>
        <small>AN INDEPENDENT UNIVERSE</small>
      </Link>

      <nav className={`nav-links ${open ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.url}
            onClick={() => setOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </nav>

      <a href="/#music" className="nav-cta">
        LISTEN NOW <ArrowUpRight size={16} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
