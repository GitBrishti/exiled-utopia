
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Feather, Music2 } from "lucide-react";

export default function PoetryCard({ poem, onRead }) {
  const musicalPoems = ["B007", "B008", "E001"];
  const isBengali = poem.language === "Bengali";

  return (
    <motion.button
      className="poetry-card"
      onClick={() => onRead(poem)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      <div className="poetry-card-top">
        <Feather size={22} />
      </div>

      <h3 className={isBengali ? "bengali" : ""}>
        {poem.title}
      </h3>

      <p className={isBengali ? "bengali" : ""}>
        {poem.body
          .trim()
          .split("\n")
          .filter(Boolean)
          .slice(0, 3)
          .join("\n")}
      </p>

      {musicalPoems.includes(poem.id) && (
        <div className="musical-label">
          <Music2 size={14} />
          ALSO A SONG
        </div>
      )}

      <div className="poetry-card-bottom">
        <span>READ THE POEM</span>
        <ArrowUpRight size={20} />
      </div>
    </motion.button>
  );
}
