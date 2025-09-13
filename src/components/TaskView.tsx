"use client";

import { useState } from "react";
import { Task, Timesheet } from "../types";
import { Timer } from "./Timer";

type TaskViewProps = {
  task: Task;
  onAddTimesheet: (start: number, end: number, note?: string) => void;
  onBack: () => void;
};

export function TaskView({ task, onAddTimesheet, onBack }: TaskViewProps) {
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerStartTime, setTimerStartTime] = useState<number | null>(null);
  const [note, setNote] = useState("");

  const handleTimerStart = () => {
    setIsTimerRunning(true);
    setTimerStartTime(Date.now());
  };

  const handleTimerStop = (duration: number) => {
    if (timerStartTime) {
      onAddTimesheet(
        timerStartTime,
        timerStartTime + duration,
        note.trim() || undefined
      );
      setIsTimerRunning(false);
      setTimerStartTime(null);
      setNote("");
    }
  };

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor(totalSeconds % 3600 / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${seconds}s`;
    }
    return `${minutes}m ${seconds}s`;
  };

  const formatDateTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  const totalTime = task.timesheets.reduce(
    (sum, timesheet) => sum + timesheet.duration,
    0
  );

  return (
    <div className="p-4" data-oid="hhp9bsg">
      <div className="flex items-center gap-2 mb-6" data-oid=":48n20v">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          data-oid="4yuq5ih">

          ←
        </button>
        <h1 className="text-2xl font-bold text-gray-900" data-oid="d-iumuy">
          {task.name}
        </h1>
      </div>

      <div className="mb-6" data-oid="17k2m_c">
        <Timer
          onStart={handleTimerStart}
          onStop={handleTimerStop}
          isRunning={isTimerRunning}
          data-oid="kj8unxr" />


        {isTimerRunning &&
        <div className="mt-4" data-oid="f_w8pjo">
            <input
            type="text"
            placeholder="Add a note (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            data-oid="-njw20r" />

          </div>
        }
      </div>

      <div className="mb-6" data-oid="sjf7d4l">
        <h2
          className="text-lg font-semibold text-gray-900 mb-2"
          data-oid="iem4lh9">

          Time Entries ({task.timesheets.length})
        </h2>
        <p className="text-sm text-gray-600 mb-4" data-oid="-dh0ws6">
          Total time:{" "}
          <span className="font-medium text-blue-600" data-oid="ul5vvib">
            {formatTime(totalTime)}
          </span>
        </p>

        <div className="space-y-3" data-oid="nx1po-q">
          {task.timesheets.map((timesheet) =>
          <div
            key={timesheet.id}
            className="bg-white border border-gray-200 rounded-lg p-4"
            data-oid="i84h546">

              <div
              className="flex justify-between items-start mb-2"
              data-oid="55t3yd1">

                <div className="text-sm text-gray-600" data-oid="68m0e:l">
                  {formatDateTime(timesheet.start)} -{" "}
                  {formatDateTime(timesheet.end)}
                </div>
                <div
                className="text-sm font-medium text-blue-600"
                data-oid="8fartf5">

                  {formatTime(timesheet.duration)}
                </div>
              </div>

              {timesheet.note &&
            <div
              className="text-sm text-gray-800 bg-gray-50 p-2 rounded"
              data-oid="knodokm">

                  {timesheet.note}
                </div>
            }
            </div>
          )}

          {task.timesheets.length === 0 &&
          <div className="text-center py-8 text-gray-500" data-oid="rpwrmgu">
              No time entries yet. Start the timer to track your work!
            </div>
          }
        </div>
      </div>
    </div>);

}