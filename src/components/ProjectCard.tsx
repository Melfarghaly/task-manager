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
      data-oid="ymx5h_s">

      <h3
        className="font-semibold text-lg text-gray-900 mb-2"
        data-oid="djq_q4f">

        {project.name}
      </h3>

      <div
        className="flex flex-col gap-1 text-sm text-gray-600"
        data-oid="93_a4gl">

        <div className="flex justify-between" data-oid="gkmf.rj">
          <span data-oid="fcqxj1l">Tasks:</span>
          <span className="font-medium" data-oid="br0xa9j">
            {totalTasks}
          </span>
        </div>
        <div className="flex justify-between" data-oid=".bs.b7w">
          <span data-oid="5cu9dnc">Time entries:</span>
          <span className="font-medium" data-oid="ujxz8s8">
            {totalTimesheets}
          </span>
        </div>
        <div className="flex justify-between" data-oid="58qxax8">
          <span data-oid="ty9:9ju">Total time:</span>
          <span className="font-medium text-blue-600" data-oid="39ymcs-">
            {formatDuration(totalTime)}
          </span>
        </div>
      </div>
    </div>);

}