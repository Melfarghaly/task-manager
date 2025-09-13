"use client";

import { useState, useEffect, useCallback } from "react";

type TimerProps = {
  onStart: () => void;
  onStop: (duration: number) => void;
  isRunning?: boolean;
};

export function Timer({
  onStart,
  onStop,
  isRunning: externalRunning
}: TimerProps) {
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (externalRunning !== undefined) {
      setIsRunning(externalRunning);
    }
  }, [externalRunning]);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    if (isRunning && startTime) {
      intervalId = setInterval(() => {
        setElapsed(Date.now() - startTime);
      }, 100);
    }

    return () => clearInterval(intervalId);
  }, [isRunning, startTime]);

  const handleStart = useCallback(() => {
    const now = Date.now();
    setStartTime(now);
    setIsRunning(true);
    setElapsed(0);
    onStart();
  }, [onStart]);

  const handleStop = useCallback(() => {
    if (startTime) {
      const duration = Date.now() - startTime;
      setIsRunning(false);
      setStartTime(null);
      setElapsed(0);
      onStop(duration);
    }
  }, [startTime, onStop]);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className="flex flex-col items-center gap-4 p-4 bg-gray-50 rounded-lg"
      data-oid="guforys">

      <div
        className="text-3xl font-mono font-bold text-gray-900"
        data-oid="h.wv40h">

        {formatTime(elapsed)}
      </div>

      <div className="flex gap-2" data-oid="90ufk:b">
        {!isRunning ?
        <button
          onClick={handleStart}
          className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
          data-oid="6itsnma">

            Start
          </button> :

        <button
          onClick={handleStop}
          className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
          data-oid="0hj0pil">

            Stop
          </button>
        }
      </div>
    </div>);

}