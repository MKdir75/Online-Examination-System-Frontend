import { useState, useEffect } from "react";

export default function Timer({ duration, onFinish }) {
  const [time, setTime] = useState(duration);

  useEffect(() => {
    if (time <= 0) {
      onFinish();
      return;
    }
    const interval = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [time, onFinish]);

  return <div className="text-red-600 font-bold">Time Left: {time}s</div>;
}
