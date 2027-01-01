
import { useState, useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  Float,
} from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Mail, X, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import "./Cake.css";

const SLICE_START = 0.15;
const SLICE_ANGLE = Math.PI / 3;
const REMAINING_START = SLICE_START + SLICE_ANGLE;
const REMAINING_ANGLE = Math.PI * 2 - SLICE_ANGLE;

const RELATIONSHIP_START = new Date(2021, 3, 24, 15, 0, 29).getTime();

// --------------------------------------------------
// CAKE LAYERS
// --------------------------------------------------

function CakeLayer({ radius, height, y, color, cut, slice = false }) {
  const start = slice ? SLICE_START : cut ? REMAINING_START : 0;
  const angle = slice ? SLICE_ANGLE : cut ? REMAINING_ANGLE : Math.PI * 2;

  return (
    <mesh position={[0, y, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, height, 96, 1, false, start, angle]} />
      <meshStandardMaterial color={color} roughness={0.55} side={2} />
    </mesh>
  );
}

// --------------------------------------------------
// SEPARATED CAKE SLICE
// --------------------------------------------------

function CakeSlice() {
  return (
    <group position={[0.95, 0.08, 0.72]}>
      <CakeLayer radius={1.25} height={0.55} y={0} color="#e98cac" slice />
      <CakeLayer radius={1.26} height={0.13} y={0.34} color="#fff0e5" slice />
      <CakeLayer radius={1.18} height={0.55} y={0.67} color="#f3a8c2" slice />
      <CakeLayer radius={1.22} height={0.12} y={0.97} color="#ffd5e2" slice />

      <mesh position={[0.35, 1.14, 0.25]} castShadow>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshStandardMaterial color="#e83f68" />
      </mesh>
    </group>
  );
}

// --------------------------------------------------
// MAIN 3D CAKE
// --------------------------------------------------

function CakeModel({ cut, blown }) {
  return (
    <group>
      <CakeLayer radius={1.25} height={0.55} y={0} color="#e98cac" cut={cut} />
      <CakeLayer radius={1.26} height={0.13} y={0.34} color="#fff0e5" cut={cut} />
      <CakeLayer radius={1.18} height={0.55} y={0.67} color="#f3a8c2" cut={cut} />
      <CakeLayer radius={1.22} height={0.12} y={0.97} color="#ffd5e2" cut={cut} />

      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const insideMissingSlice =
          cut && angle >= SLICE_START && angle <= REMAINING_START;

        if (insideMissingSlice) return null;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 1.05,
              1.08,
              Math.sin(angle) * 1.05,
            ]}
            castShadow
          >
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial color="#fff5f8" />
          </mesh>
        );
      })}

      {[
        [-0.45, 1.13, -0.35],
        [0.4, 1.13, -0.4],
        [-0.35, 1.13, 0.45],
        [0.45, 1.13, 0.4],
      ].map((position, i) => (
        <mesh key={i} position={position} castShadow>
          <sphereGeometry args={[0.15, 20, 20]} />
          <meshStandardMaterial color="#e83f68" />
        </mesh>
      ))}

      {!blown && (
        <group position={[0, 1.45, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.045, 0.045, 0.55, 20]} />
            <meshStandardMaterial color="#fff5d9" />
          </mesh>

          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.047, 0.047, 0.06, 20]} />
            <meshStandardMaterial color="#ff82ac" />
          </mesh>

          <Float speed={5} floatIntensity={0.12}>
            <mesh position={[0, 0.36, 0]}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshBasicMaterial color="#ffad42" />
            </mesh>
          </Float>
        </group>
      )}

      {cut && <CakeSlice />}
    </group>
  );
}

// --------------------------------------------------
// BIRTHDAY LETTER
// --------------------------------------------------

function BirthdayLetter({ onClose }) {
  return (
    <motion.div
      className="letter-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="birthday-letter"
        initial={{ opacity: 0, y: 70, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.9 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <button className="letter-close" onClick={onClose} aria-label="Close letter">
          <X size={21} />
        </button>

        <div className="letter-heart">
          <Heart fill="currentColor" size={32} />
        </div>

        <p className="letter-eyebrow">A LITTLE SOMETHING FROM MY HEART</p>

        <h2>To My Boonoo,</h2>

        <div className="letter-divider">♡ ───────── ♡</div>

        <div className="letter-body">
          <p>Happy Birthday, my love! ❤️</p>

          <p>
            I wish I could put into words just how much you mean to me.
            You are one of the most beautiful parts of my life, and I
            feel lucky to have you beside me.
          </p>

          <p>
            We may fight, we may disagree, and sometimes things may not
            go exactly as we want. But through everything, my heart
            keeps choosing you. I want us to keep growing, laughing,
            learning, and making countless beautiful memories together.
          </p>

          <p>
            I want to be there for your happiest moments, hold your hand
            through the difficult ones, and remind you every day how
            loved and special you are.
          </p>

          <p>
            Never stop smiling, never stop dreaming, and never forget
            that you have someone who wishes nothing but happiness for you.
          </p>

          <p className="letter-final">
            I love you endlessly, my princess. Here's to you, today and always. 💗
          </p>
        </div>

        <div className="letter-signature">
          Forever yours,
          <br />
          <span>Your Petla ❤️</span>
        </div>

        <div className="letter-bottom-heart">♡</div>
      </motion.div>
    </motion.div>
  );
}

// --------------------------------------------------
// CELEBRATION EFFECT
// --------------------------------------------------

function CelebrationEffect() {
  const hearts = ["💗", "💕", "❤️", "💖", "💘", "💝", "💓", "🌸"];

  return (
    <motion.div
      className="celebration-hearts"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="celebration-message"
        initial={{ opacity: 0, y: 25, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7 }}
      >
        <Heart fill="currentColor" size={35} />
        <h2>You're my favourite forever!</h2>
        <p>Every heartbeat, every day, it's you. 💗</p>
      </motion.div>

      {hearts.map((heart, i) => (
        <motion.span
          key={i}
          className="celebration-heart"
          style={{ left: `${5 + i * 12}%` }}
          initial={{ y: "105vh", opacity: 0, scale: 0.5 }}
          animate={{
            y: "-15vh",
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1.2, 1, 0.7],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: 4 + (i % 3),
            delay: i * 0.15,
            ease: "easeOut",
          }}
        >
          {heart}
        </motion.span>
      ))}
    </motion.div>
  );
}

// --------------------------------------------------
// FINAL SURPRISE + LIVE RELATIONSHIP COUNTER
// --------------------------------------------------

function FinalSurprise({ onClose }) {
  const [elapsed, setElapsed] = useState(0);
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    const updateCounter = () => {
      setElapsed(Math.max(0, Date.now() - RELATIONSHIP_START));
    };

    updateCounter();
    const timer = setInterval(updateCounter, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!celebrating) return;

    const timer = setTimeout(() => {
      setCelebrating(false);
    }, 6500);

    return () => clearTimeout(timer);
  }, [celebrating]);

  const totalSeconds = Math.floor(elapsed / 1000);
  const totalDays = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const celebrateAgain = () => {
    setCelebrating(true);

    confetti({
      particleCount: 220,
      spread: 140,
      startVelocity: 55,
      origin: { y: 0.6 },
      colors: ["#ff4f91", "#ff9fbd", "#ffd6e5", "#ffffff", "#e83f68"],
    });

    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 100,
        startVelocity: 40,
        origin: { x: 0.15, y: 0.65 },
        colors: ["#ff4f91", "#ff9fbd", "#ffffff"],
      });

      confetti({
        particleCount: 100,
        spread: 100,
        startVelocity: 40,
        origin: { x: 0.85, y: 0.65 },
        colors: ["#ff4f91", "#ff9fbd", "#ffffff"],
      });
    }, 350);
  };

  return (
    <motion.div
      className="final-surprise-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="final-surprise"
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <button className="final-close" onClick={onClose} aria-label="Close final surprise">
          <X size={22} />
        </button>

        <motion.div
          className="final-big-heart"
          animate={{ scale: [1, 1.12, 1], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Heart fill="currentColor" size={76} />
        </motion.div>

        <div className="final-sparkle">
          <Sparkles size={20} />
          <span>ONE LAST THING...</span>
          <Sparkles size={20} />
        </div>

        <h1>My Forever Person ❤️</h1>

        <p className="final-intro">
          From 24 April 2021 to every tomorrow...
          <br />
          I'm so grateful that our story began.
        </p>

        <div className="relationship-date">
          <span>OUR STORY BEGAN</span>
          <strong>24 APRIL 2021</strong>
        </div>

        <p className="together-label">And we've been together for...</p>

        <div className="relationship-counter">
          <div>
            <strong>{totalDays}</strong>
            <span>Days</span>
          </div>
          <div>
            <strong>{String(hours).padStart(2, "0")}</strong>
            <span>Hours</span>
          </div>
          <div>
            <strong>{String(minutes).padStart(2, "0")}</strong>
            <span>Minutes</span>
          </div>
          <div>
            <strong>{String(seconds).padStart(2, "0")}</strong>
            <span>Seconds</span>
          </div>
        </div>

        <div className="final-message">
          <p>
            No matter how many birthdays come and go, I want to celebrate
            every single one with you.
          </p>
          <p>
            I don't know what every tomorrow will look like, but I know
            who I want beside me when it comes.
          </p>
          <h2>You. Always you. 💗</h2>
        </div>

        <motion.div
          className="final-ending-heart"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ❤️
        </motion.div>

        <p className="final-signature">Happy Birthday, my Boonoo.</p>
        <p className="final-small">Forever yours, Your Petla 💕</p>

        <button className="final-celebrate-button" onClick={celebrateAgain}>
          Celebrate Us! 🎉
        </button>
      </motion.div>

      <AnimatePresence>
        {celebrating && <CelebrationEffect />}
      </AnimatePresence>
    </motion.div>
  );
}

// --------------------------------------------------
// MAIN CAKE PAGE
// --------------------------------------------------

export default function Cake() {
  const [cut, setCut] = useState(false);
  const [blown, setBlown] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [showFinal, setShowFinal] = useState(false);

  const dragStart = useRef(null);

  const celebrate = () => {
    confetti({
      particleCount: 130,
      spread: 100,
      origin: { y: 0.65 },
    });
  };

  const cutCake = () => {
    if (cut) return;
    setCut(true);
    celebrate();
  };

  const blowCandle = () => {
    if (blown) return;
    setBlown(true);
    celebrate();
  };

  const handlePointerDown = (event) => {
    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
    };

    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    if (!dragStart.current) return;

    const deltaX = event.clientX - dragStart.current.x;
    const deltaY = event.clientY - dragStart.current.y;

    if (deltaX > 65 && Math.abs(deltaY) < 160) {
      cutCake();
    }

    dragStart.current = null;
    setDragging(false);
  };

  const openFinalSurprise = () => {
    setShowLetter(false);
    setShowFinal(true);
  };

  return (
    <div className="cake-page">
      <div className="cake-heading">
        <h1>Make a Wish, Boonoo! 🎂</h1>
        <p>A little cake, made with a whole lot of love ❤️</p>
      </div>

      <div className="cake-scene">
        <Canvas camera={{ position: [3.5, 3.2, 5.5], fov: 45 }} shadows>
          <color attach="background" args={["#fff0f5"]} />
          <ambientLight intensity={1.4} />
          <directionalLight position={[5, 7, 5]} intensity={2} castShadow />
          <pointLight position={[-4, 3, -3]} intensity={1} color="#ffc5dc" />

          <CakeModel cut={cut} blown={blown} />

          <ContactShadows
            position={[0, -0.3, 0]}
            opacity={0.35}
            scale={7}
            blur={2}
          />

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            minPolarAngle={0.7}
            maxPolarAngle={1.8}
          />
        </Canvas>
      </div>

      <div className="cake-instructions">
        <p>☝️ Drag the cake to look around</p>
      </div>

      {!cut && (
        <div
          className="knife-area"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStart.current = null;
            setDragging(false);
          }}
          style={{ touchAction: "none", userSelect: "none" }}
        >
          <div className={`cake-knife ${dragging ? "dragging" : ""}`}>
            🔪
          </div>
          <p>Drag the knife towards the right to cut the cake!</p>
        </div>
      )}

      <div className="cake-buttons">
        {!cut && <button onClick={cutCake}>🔪 Cut the Cake</button>}
        {!blown && <button onClick={blowCandle}>🌬️ Blow the Candle</button>}
      </div>

      {cut && (
        <div className="cake-message">
          <h2>One slice for my favourite person! 💗</h2>
          <p>You deserve all the sweetness in this world.</p>
        </div>
      )}

      {blown && (
        <div className="cake-message">
          <h2>Happy Birthday, Boonoo! 🎉</h2>
          <p>May every wish in your heart come true. I love you! ❤️</p>
        </div>
      )}

      {cut && (
        <motion.div
          className="letter-invitation"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="letter-envelope">
            <Mail size={35} />
          </div>

          <h2>Wait... I have one more surprise! 💌</h2>
          <p>There's something special I want you to read.</p>
          <button onClick={() => setShowLetter(true)}>
            Open My Letter 💗
          </button>
        </motion.div>
      )}

      <AnimatePresence>
        {showLetter && <BirthdayLetter onClose={openFinalSurprise} />}
        {showFinal && <FinalSurprise onClose={() => setShowFinal(false)} />}
      </AnimatePresence>
    </div>
  );
}
