
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart } from "lucide-react";
import "./PhotoWall.css";

const photos = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: `/photos/photo${i + 1}.jpg`,
  caption: [
    "My favourite person ❤️",
    "A moment I'll never forget",
    "My happiness ♡",
    "Forever my favourite",
    "Us, always",
    "My beautiful girl",
    "Little moments, big memories",
    "My safe place",
    "Every smile matters",
    "My favourite adventure",
    "A lifetime of memories",
    "You and me, always ❤️",
  ][i],
}));

function PhotoWall({ onContinue }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <main className="memory-page">
      <div className="memory-heading">
        <p>OUR LITTLE UNIVERSE</p>
        <h1>Every picture tells <span>a story.</span></h1>
        <div className="memory-heart">♡</div>
        <p className="memory-subtitle">
          Twelve little moments, one beautiful love story.
        </p>
      </div>

      <section className="photo-wall">
        <div className="light-string">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="fairy-bulb" />
          ))}
        </div>

        <div className="photo-grid">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              className="polaroid"
              style={{
                "--rotation": `${[-5, 4, -3, 5, -4, 3][index % 6]}deg`,
                "--delay": `${index * 0.12}s`,
              }}
              initial={{ opacity: 0, y: -35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.08 }}
              whileHover={{ scale: 1.07, rotate: 0, zIndex: 5 }}
              onClick={() => setSelectedPhoto(photo)}
            >
              <span className="photo-clip">
                <span />
              </span>

              <span className="photo-frame">
                <img src={photo.src} alt={`Memory ${photo.id}`} />
                <span className="photo-caption">{photo.caption}</span>
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="love-letter">
        <Heart size={25} fill="currentColor" />

        <p className="letter-label">A LITTLE LETTER FOR YOU</p>

        <h2>To my favourite human...</h2>

        <p>
          Boonoo, if I could collect every happy moment
          we've shared and put them inside a little box,
          it would be my most precious treasure.
          Every photograph here reminds me how lucky
          I am to have you in my life.
        </p>

        <p className="letter-ending">
          I don't just want more pictures with you.
          I want a lifetime of memories with you. ❤️
        </p>

        <span className="letter-signature">
          Forever yours ♡
        </span>
      </section>

      <button className="cake-navigation" onClick={onContinue}>
        There's one more surprise for you →
      </button>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="photo-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button className="close-photo">
              <X size={24} />
            </button>

            <motion.div
              className="enlarged-photo"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedPhoto.src} alt="Our memory" />
              <p>{selectedPhoto.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default PhotoWall;
