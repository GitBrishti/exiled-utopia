
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Disc3 } from "lucide-react";

import Hero from "../components/Hero";
import VideoCard from "../components/VideoCard";
import Poetry from "./Poetry";

import {
  originalSongs,
  livePerformances,
} from "../data/music.js";

export default function Home() {
  return (
    <main>

      {/* =================================
          01. CINEMATIC HERO
      ================================= */}

      <Hero />

      {/* =================================
          02. ANIMATED ROCK BANNER
      ================================= */}

      <div className="marquee">
        <div className="marquee-track">

          {[0, 1].map((item) => (
            <div className="marquee-group" key={item}>
              <span>POETRY</span>
              <span>✳</span>
              <span>MUSIC</span>
              <span>✳</span>
              <span>REBELLION</span>
              <span>✳</span>
              <span>IMAGINATION</span>
              <span>✳</span>
              <span>EXILED UTOPIA</span>
              <span>✳</span>
            </div>
          ))}

        </div>
      </div>

      {/* =================================
          03. COMPLETE LITERARY ARCHIVE
      ================================= */}

      <Poetry />

      {/* =================================
          04. ORIGINAL MUSIC RELEASES
      ================================= */}

      <section
        className="section music-section"
        id="music"
      >

        <div className="section-heading">

          <div>
            <p className="eyebrow">
              02 / STRUM WITH SOUMIK
            </p>

            <h2>
              SOUND OF <span>THE EXILE.</span>
            </h2>
          </div>

          <Disc3
            size={48}
            className="spinning-disc"
          />

        </div>

        <p className="section-description">
          Some stories are written.
          Some are sung.
          Discover an independent musical universe
          where words find their melodies.
        </p>

        {/* Original Music Platform Identity */}

        <motion.div
          className="music-intro"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <img
            src="/images/strum.webp"
            alt="Original Strum with Soumik artwork"
            loading="lazy"
          />

          <div>

            <p className="eyebrow">
              THE MUSICAL IDENTITY
            </p>

            <h3>STRUM WITH SOUMIK</h3>

            <p>
              Original compositions, intimate melodies,
              wandering thoughts and stories told through
              strings. An independent musical expression
              that exists beyond genres and conventions.
            </p>

            <span>
              {String(originalSongs.length).padStart(2, "0")}
              {" "}ORIGINAL RELEASES
            </span>

          </div>

        </motion.div>

        {/* Original Song Gallery */}

        <div className="video-grid">

          {originalSongs.map((song) => (
            <VideoCard
              key={song.id}
              video={song}
            />
          ))}

        </div>

      </section>

      {/* =================================
          05. LIVE PERFORMANCES
      ================================= */}

      <section
        className="section"
        id="live"
      >

        <div className="section-heading">

          <div>

            <p className="eyebrow">
              03 / LIVE & UNPLUGGED
            </p>

            <h2>
              BEYOND <span>THE STUDIO.</span>
            </h2>

          </div>

        </div>

        <p className="section-description">
          Raw. Unfiltered. Alive.
          Moments where music leaves the recording room
          and becomes an experience shared with others.
        </p>

        <div className="video-grid live-grid">

          {livePerformances.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
            />
          ))}

        </div>

      </section>

      {/* =================================
          06. THE ARTIST
      ================================= */}

      <section
        className="artist-section"
        id="artist"
      >

        <motion.div
          className="artist-image"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <img
            src="/images/soumik.jpeg"
            alt="Soumik playing his guitar in the mountains"
            loading="lazy"
          />

        </motion.div>

        <motion.div
          className="artist-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <p className="eyebrow">
            04 / THE HUMAN BEHIND THE ART
          </p>

          <h2>
            MEET <span>SOUMIK.</span>
          </h2>

          <h3>
            Poet. Songwriter. Independent Artist.
          </h3>

          <p>
            Soumik expresses himself through poetry,
            songwriting and original music. His creative
            universe moves between Bengali and English,
            between words on paper and melodies on strings.
          </p>

          <p>
            Through Strum with Soumik, his words find
            another existence in music. His poetry and
            compositions explore imagination, love,
            rebellion, belonging and the complexities
            of human existence.
          </p>

          <p>
            Exiled Utopia is a home for these expressions.
            An ever-growing collection of writings,
            original compositions, live performances
            and his evolving artistic journey.
          </p>

          <div className="hero-actions">

            <a
              href="#writings"
              className="btn-primary"
            >
              EXPLORE HIS WRITINGS
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#music"
              className="btn-outline"
            >
              DISCOVER HIS MUSIC
              <ArrowUpRight size={18} />
            </a>

          </div>

        </motion.div>

      </section>

    </main>
  );
}
