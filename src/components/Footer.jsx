
import { ArrowUpRight, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <p className="eyebrow">
            THE UNIVERSE CONTINUES
          </p>

          <h2>
            STAY WILD.
            <br />
            <span>STAY EXILED.</span>
          </h2>

          <p>
            An independent home for words, music
            and wandering souls.
          </p>
        </div>

        <div className="footer-links">
          <a href="#writings">
            Writings <ArrowUpRight size={16} />
          </a>

          <a href="#music">
            Original Music <ArrowUpRight size={16} />
          </a>

          <a href="#live">
            Live Performances <ArrowUpRight size={16} />
          </a>

          <a href="#artist">
            The Artist <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} EXILED UTOPIA
        </span>

        <span>WORDS. MUSIC. REBELLION.</span>

        <button
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          BACK TO TOP <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}
