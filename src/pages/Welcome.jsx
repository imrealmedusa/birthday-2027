
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import "./Welcome.css";

function Welcome({ onContinue }) {
  return (
    <main className="welcome-page">
      <div className="welcome-particles">
        {Array.from({ length: 20 }, (_, i) => (
          <motion.span
            key={i}
            className="particle"
            initial={{ y: "100vh", opacity: 0 }}
            animate={{
              y: "-100vh",
              opacity: [0, 1, 0],
              x: [0, 25, -20, 0],
            }}
            transition={{
              duration: 12 + (i % 5) * 2,
              repeat: Infinity,
              delay: i * 0.8,
            }}
            style={{
              left: `${(i * 37) % 100}%`,
            }}
          >
            {i % 2 === 0 ? "♡" : "✧"}
          </motion.span>
        ))}
      </div>

      <motion.div
        className="welcome-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        <motion.div
          className="welcome-heart"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ♡
        </motion.div>

        <p className="welcome-eyebrow">
          TODAY IS ALL ABOUT YOU
        </p>

        <h1>
          Happy Birthday,
          <br />
          <span>My Boonoo</span>
        </h1>

        <div className="welcome-divider">
          <span>────</span>
          <Heart size={15} fill="currentColor" />
          <span>────</span>
        </div>

        <p className="welcome-message">
          To the girl who makes my world a little brighter,
          my days a little happier, and my heart a lot fuller.
          Today, I just want to remind you how incredibly
          special you are to me.
        </p>

        <p className="welcome-love">
          This little world belongs to you, princess. ❤️
        </p>

        <motion.button
          className="welcome-button"
          onClick={onContinue}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
        >
          Enter My Little World
          <span> → </span>
        </motion.button>

        <div className="welcome-footer">
          MADE WITH ENDLESS LOVE, JUST FOR YOU
        </div>
      </motion.div>
    </main>
  );
}

export default Welcome;
