
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image" />
      <div className="hero-overlay" />
      <div className="hero-grain" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="eyebrow">
          <span className="status-dot" />
          INDEPENDENT ARTIST / POET / MUSICIAN
        </div>

        <h1 className="hero-title">
          EXILED
          <br />
          <span>UTOPIA.</span>
        </h1>

        <div className="hero-divider" />

        <p className="hero-tagline">
          For the beautifully misplaced.
        </p>

        <p className="hero-description">
          An independent universe of poetry, original music,
          wandering thoughts and everything that refuses
          to belong.
        </p>

        <div className="hero-actions">
          <a href="#writings" className="btn-primary">
            EXPLORE THE WORDS
            <ArrowUpRight size={18} />
          </a>

          <a href="#music" className="btn-outline">
            <Play size={16} />
            HEAR THE MUSIC
          </a>
        </div>
      </motion.div>

      <div className="hero-credit">
        <span>01 — THE ARTIST</span>
        <strong>SOUMIK</strong>
        <small>STRUM WITH SOUMIK</small>
      </div>

      <a
        href="#writings"
        className="scroll-indicator"
        aria-label="Scroll to writings"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
