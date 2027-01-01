
import { useEffect, useState } from "react";
import "./App.css";

import Welcome from "./pages/Welcome";
import PhotoWall from "./pages/PhotoWall";
import Cake from "./pages/Cake";
import BackgroundMusic from "./components/BackgroundMusic";

const birthday = new Date("2027-01-03T00:00:00+05:30").getTime();

function App() {
  const [timeLeft, setTimeLeft] = useState(null);
  const [currentPage, setCurrentPage] = useState("welcome");

  useEffect(() => {
    const updateCountdown = () => {
      setTimeLeft(birthday - Date.now());
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const previewPage = new URLSearchParams(
    window.location.search
  ).get("preview");

  let page;

  // DEVELOPMENT PREVIEW MODE
  if (import.meta.env.DEV && previewPage === "welcome") {
    page = (
      <Welcome
        onContinue={() => setCurrentPage("memories")}
      />
    );
  } else if (import.meta.env.DEV && previewPage === "memories") {
    page =
      currentPage === "cake" ? (
        <Cake />
      ) : (
        <PhotoWall
          onContinue={() => setCurrentPage("cake")}
        />
      );
  } else if (import.meta.env.DEV && previewPage === "cake") {
    page = <Cake />;
  }

  // LOADING SCREEN
  else if (timeLeft === null) {
    page = (
      <div className="loading-screen">
        Loading something special... 💗
      </div>
    );
  }

  // BIRTHDAY COUNTDOWN LOCK
  else if (timeLeft > 0) {
    const days = Math.floor(timeLeft / 86400000);
    const hours = Math.floor(
      (timeLeft % 86400000) / 3600000
    );
    const minutes = Math.floor(
      (timeLeft % 3600000) / 60000
    );
    const seconds = Math.floor(
      (timeLeft % 60000) / 1000
    );

    page = (
      <div className="lock-screen">
       <div className="floating-hearts">
  <span>💗</span>
  <span>♡</span>
  <span>💕</span>
  <span>💖</span>
</div>
        <h1>Something Special Is Waiting...</h1>

        <p>
          A little surprise for someone very special.
        </p>

        <div className="countdown">
          <div>
            <strong>{days}</strong>
            <span>Days</span>
          </div>

          <div>
            <strong>{hours}</strong>
            <span>Hours</span>
          </div>

          <div>
            <strong>{minutes}</strong>
            <span>Minutes</span>
          </div>

          <div>
            <strong>{seconds}</strong>
            <span>Seconds</span>
          </div>
        </div>

        <p className="lock-footer">
          Only for my Boonoo ❤️
        </p>
      </div>
    );
  }

  // BIRTHDAY WEBSITE NAVIGATION
  else if (currentPage === "welcome") {
    page = (
      <Welcome
        onContinue={() => setCurrentPage("memories")}
      />
    );
  } else if (currentPage === "memories") {
    page = (
      <PhotoWall
        onContinue={() => setCurrentPage("cake")}
      />
    );
  } else {
    page = <Cake />;
  }

  return (
    <>
      <BackgroundMusic />
      {page}
    </>
  );
}

export default App;
