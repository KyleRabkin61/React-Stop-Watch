import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef(null);

  function startTimer() {
    setIsActive(true);

    intervalRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 0.01);
    }, 10);
  }

  function stopTimer() {
    setIsActive(false);
    clearInterval(intervalRef.current);
  }

  function restartTimer() {
    stopTimer();
    setTime(0);
  }

  return (
    <>
      <div className="container">
        <div className="stop-watch">
          <div className="display">
            <h1 className="time">{time.toFixed(2)}</h1>
          </div>
          <div className="button-row">
            <button
              className={isActive ? "start-timer active" : "start-timer not-active"}
              onClick={isActive ? stopTimer : startTimer}
            >
              {isActive ? "⏸" : "▶"}
            </button>
            <button
              className="restart-timer"
              onClick={restartTimer}
            >
              Restart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
