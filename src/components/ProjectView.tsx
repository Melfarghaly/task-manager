"use client";

import { useState } from "react";
import { Project, Task } from "../types";
import { TaskView } from "./TaskView";

type ProjectViewProps = {
  project: Project;
  onAddTask: (taskName: string) => void;
  onAddTimesheet: (
  taskId: string,
  start: number,
  end: number,
  note?: string)
  => void;
  onBack: () => void;
};

export function ProjectView({
  project,
  onAddTask,
  onAddTimesheet,
  onBack
}: ProjectViewProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [newTaskName, setNewTaskName] = useState("");
  const [showNewTaskForm, setShowNewTaskForm] = useState(false);

  const handleAddTask = () => {
    if (newTaskName.trim()) {
      onAddTask(newTaskName.trim());
      setNewTaskName("");
      setShowNewTaskForm(false);
    }
  };

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor(totalSeconds % 3600 / 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  if (selectedTask) {
    return (
      <TaskView
        task={selectedTask}
        onAddTimesheet={(start, end, note) =>
        onAddTimesheet(selectedTask.id, start, end, note)
        }
        onBack={() => setSelectedTask(null)}
        data-oid="ylpc8sn" />);


  }

  const totalTime = project.tasks.reduce(
    (sum, task) =>
    sum +
    task.timesheets.reduce(
      (taskSum, timesheet) => taskSum + timesheet.duration,
      0
    ),
    0
  );

  return (
    <div className="p-4" data-oid="le3q0zw">
      <div className="flex items-center gap-2 mb-6" data-oid="z5yp:.b">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          data-oid="zk7idkl">

          ←
        </button>
        <h1 className="text-2xl font-bold text-gray-900" data-oid="uvg1xfp">
          {project.name}
        </h1>
      </div>

      <div className="mb-6 p-4 bg-blue-50 rounded-lg" data-oid="ni4j_xq">
        <div className="flex justify-between items-center" data-oid="mn8zi1:">
          <span className="text-gray-700" data-oid="9rkmpyg">
            Total project time:
          </span>
          <span
            className="text-lg font-semibold text-blue-600"
            data-oid="yb2d-.3">

            {formatTime(totalTime)}
          </span>
        </div>
      </div>

      <div
        className="flex justify-between items-center mb-4"
        data-oid="7alq7_v">

        <h2 className="text-lg font-semibold text-gray-900" data-oid="j_ouh95">
          Tasks ({project.tasks.length})
        </h2>
        <button
          onClick={() => setShowNewTaskForm(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
          data-oid="k4nf29h">

          Add Task
        </button>
      </div>

      {showNewTaskForm &&
      <div className="mb-4 p-4 bg-gray-50 rounded-lg" data-oid="6ice20c">
          <div className="flex gap-2" data-oid="vdx4rxi">
            <input
            type="text"
            placeholder="Task name"
            value={newTaskName}
            onChange={(e) => setNewTaskName(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyPress={(e) => e.key === "Enter" && handleAddTask()}
            autoFocus
            data-oid="j7gwz7k" />


            <button
            onClick={handleAddTask}
            disabled={!newTaskName.trim()}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-300 transition-colors"
            data-oid=":vy3ano">

              Add
            </button>
            <button
            onClick={() => {
              setShowNewTaskForm(false);
              setNewTaskName("");
            }}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
            data-oid="5jqumh0">

              Cancel
            </button>
          </div>
        </div>
      }

      <div className="space-y-3" data-oid=":ghpb5_">
        {project.tasks.map((task) => {
          const taskTime = task.timesheets.reduce(
            (sum, timesheet) => sum + timesheet.duration,
            0
          );

          return (
            <div
              key={task.id}
              onClick={() => setSelectedTask(task)}
              className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
              data-oid=".q5zo-n">

              <div
                className="flex justify-between items-center mb-2"
                data-oid="n9n.iz2">

                <h3 className="font-medium text-gray-900" data-oid="re18a7y">
                  {task.name}
                </h3>
                <span
                  className="text-sm font-medium text-blue-600"
                  data-oid="ub:p.d7">

                  {formatTime(taskTime)}
                </span>
              </div>

              <div className="text-sm text-gray-600" data-oid="2fga77m">
                {task.timesheets.length} time{" "}
                {task.timesheets.length === 1 ? "entry" : "entries"}
              </div>
            </div>);

        })}

        {project.tasks.length === 0 &&
        <div className="text-center py-8 text-gray-500" data-oid="lkv05i3">
            No tasks yet. Add your first task to get started!
          </div>
        }
      </div>
    </div>);

}