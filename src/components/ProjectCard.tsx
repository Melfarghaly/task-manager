"use client";

import { Project } from "../types";

type ProjectCardProps = {
  project: Project;
  onClick: () => void;
};

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const totalTasks = project.tasks.length;
  const totalTimesheets = project.tasks.reduce(
    (sum, task) => sum + task.timesheets.length,
    0
  );
  const totalTime = project.tasks.reduce(
    (sum, task) =>
    sum +
    task.timesheets.reduce(
      (taskSum, timesheet) => taskSum + timesheet.duration,
      0
    ),
    0
  );

  const formatDuration = (ms: number) => {
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor(ms % (1000 * 60 * 60) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
      data-oid="eh6ayhu">

      <h3
        className="font-semibold text-lg text-gray-900 mb-2"
        data-oid="sldj4pl">

        {project.name}
      </h3>

      <div
        className="flex flex-col gap-1 text-sm text-gray-600"
        data-oid="5wuytox">

        <div className="flex justify-between" data-oid="b8kughx">
          <span data-oid=".ld0snf">Tasks:</span>
          <span className="font-medium" data-oid="3ksv4pn">
            {totalTasks}
          </span>
        </div>
        <div className="flex justify-between" data-oid="he778r1">
          <span data-oid="pmg9trl">Time entries:</span>
          <span className="font-medium" data-oid="lqlit6o">
            {totalTimesheets}
          </span>
        </div>
        <div className="flex justify-between" data-oid="metgx8c">
          <span data-oid="abg75u5">Total time:</span>
          <span className="font-medium text-blue-600" data-oid="p9sari5">
            {formatDuration(totalTime)}
          </span>
        </div>
      </div>
    </div>);

}