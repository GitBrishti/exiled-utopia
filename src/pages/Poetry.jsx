
import React, { useState, useEffect, useRef } from "react";
import { Search, Feather, X, Music2, ArrowUpRight } from "lucide-react";
import PoetryCard from "../components/PoetryCard";
import poems from "../poems.json";

const songLinks = {
  B007: "https://youtu.be/gqf_AvgdSD8",
  B008: "https://youtu.be/oJVTZuxq0N4",
  E001: "https://youtu.be/IEaCiopMJNw",
};

export default function Poetry() {
  const [language, setLanguage] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedPoem, setSelectedPoem] = useState(null);
  const dialogRef = useRef(null);

  const filteredPoems = poems.filter((poem) => {
    const matchesLanguage =
      language === "All" || poem.language === language;

    const query = search.trim().toLowerCase();

    const matchesSearch =
      poem.title.toLowerCase().includes(query) ||
      poem.body.toLowerCase().includes(query);

    return matchesLanguage && matchesSearch;
  });

  useEffect(() => {
    if (!selectedPoem) return;

    const dialog = dialogRef.current;
    dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [selectedPoem]);

  return (
    <section className="section poetry-section" id="writings">

      <div className="section-heading">
        <div>
          <p className="eyebrow">
            01 / THE LITERARY ARCHIVE
          </p>

          <h2>
            THE WRITTEN <span>WORLD.</span>
          </h2>
        </div>

        <Feather size={42} className="section-icon" />
      </div>

      <p className="section-description">
        Words that wander. Thoughts that refuse to sleep.
        An archive of poetry, imagination and beautifully
        misplaced emotions.
      </p>

      <div className="poetry-quote">
        <span className="eyebrow">FROM THE ARCHIVE / HOME</span>

        <blockquote>
          Where we kiss utopia in every mistake
          <br />
          There,
          <br />
          There I tremble and call it home.
        </blockquote>

        <span>— SOUMIK</span>
      </div>

      <div className="archive-toolbar">

        <div className="poetry-filters">
          {["All", "Bengali", "English"].map((item) => (
            <button
              key={item}
              className={language === item ? "filter active" : "filter"}
              onClick={() => setLanguage(item)}
              aria-pressed={language === item}
            >
              {item === "All"
                ? "ALL WRITINGS"
                : item === "Bengali"
                ? "বাংলা"
                : "ENGLISH"}
            </button>
          ))}
        </div>

        <div className="poetry-search">
          <Search size={18} />

          <input
            type="search"
            placeholder="Find a poem..."
            aria-label="Search poems"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

      </div>

      <div className="archive-count">
        {filteredPoems.length} WRITINGS FOUND
      </div>

      <div className="poetry-grid">
        {filteredPoems.map((poem) => (
          <PoetryCard
            key={poem.id}
            poem={poem}
            onRead={setSelectedPoem}
          />
        ))}
      </div>

      {filteredPoems.length === 0 && (
        <div className="empty-poems">
          No writings match your search.
        </div>
      )}

      {selectedPoem && (
        <dialog
          ref={dialogRef}
          className="poem-dialog"
          onCancel={() => setSelectedPoem(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedPoem(null);
            }
          }}
          aria-labelledby="poem-title"
        >
          <article className="poem-reader">

            <div className="reader-header">
              <span>EXILED UTOPIA / LITERARY ARCHIVE</span>

              <button
                onClick={() => setSelectedPoem(null)}
                aria-label="Close poem"
                autoFocus
              >
                <X size={26} />
              </button>
            </div>

            <div className="reader-content">

              

              <h2
                id="poem-title"
                className={
                  selectedPoem.language === "Bengali"
                    ? "bengali"
                    : ""
                }
              >
                {selectedPoem.title}
              </h2>

              <p className="reader-author">
                WRITTEN BY SOUMIK
              </p>

              <div className="reader-divider" />

              <div
                className={`poem-body ${
                  selectedPoem.language === "Bengali"
                    ? "bengali"
                    : ""
                }`}
              >
                {selectedPoem.body}
              </div>

              {songLinks[selectedPoem.id] && (
                <div className="poem-music">

                  <Music2 size={30} />

                  <div>
                    <p className="eyebrow">
                      WHEN WORDS BECOME MUSIC
                    </p>

                    <h3>Hear the musical version.</h3>

                    <a
                      href={songLinks[selectedPoem.id]}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LISTEN ON YOUTUBE
                      <ArrowUpRight size={16} />
                    </a>
                  </div>

                </div>
              )}

              <div className="reader-end">
                ✳
                <p>EXILED UTOPIA</p>
              </div>

            </div>
          </article>
        </dialog>
      )}

    </section>
  );
}
