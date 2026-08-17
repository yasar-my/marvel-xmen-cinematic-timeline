import React, { useEffect, useState } from "react";

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timeoutId;

    const intervalId = setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          clearInterval(intervalId);

          timeoutId = setTimeout(() => {
            onDone();
          }, 250);

          return 100;
        }

        return Math.min(current + 4, 100);
      });
    }, 35);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [onDone]);

  return (
    <div className="loader">
      <div className="loader-mark">
        MARVEL <span>×</span> X-MEN
      </div>

      <div className="loader-label">
        INITIALIZING UNIVERSE
      </div>

      <div className="loader-bar">
        <i style={{ width: `${progress}%` }} />
      </div>

      <div className="loader-progress">
        {progress}%
      </div>
    </div>
  );
}