
import { useEffect, useState } from "react";
import { Play, X, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setPlaying(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () =>
      window.removeEventListener("keydown", closeOnEscape);
  }, [playing]);

  return (
    <>
      <motion.article
        className="video-card"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <button
          className="video-thumbnail"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${video.title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
            alt={video.title}
            loading="lazy"
          />

          <span className="video-type">
            {video.type}
          </span>

          <span className="play-button">
            <Play size={24} fill="currentColor" />
          </span>
        </button>

        <div className="video-info">
          <div>
            <h3>{video.title}</h3>

            {video.bengaliTitle && (
              <p className="bengali">
                {video.bengaliTitle}
              </p>
            )}

            <small>STRUM WITH SOUMIK</small>
          </div>

          <a
            href={`https://www.youtube.com/watch?v=${video.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="external-link"
            aria-label={`Watch ${video.title} on YouTube`}
          >
            <ArrowUpRight size={22} />
          </a>
        </div>
      </motion.article>

      {playing && (
        <div
          className="video-modal"
          onClick={() => setPlaying(false)}
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
        >
          <div
            className={`video-modal-content ${
              video.format === "short" ? "vertical-video" : ""
            }`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setPlaying(false)}
              aria-label="Close video"
              autoFocus
            >
              <X />
            </button>

            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}
