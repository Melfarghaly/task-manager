import { useState, useCallback } from "react";
import { AppState, Project, Task, Timesheet, newId } from "../types";

const initialState: AppState = {
  projects: []
};

export const useAppStore = () => {
  const [state, setState] = useState<AppState>(initialState);

  const addProject = useCallback((name: string) => {
    const newProject: Project = {
      id: newId(),
      name,
      tasks: []
    };
    setState((prev) => ({ ...prev, projects: [...prev.projects, newProject] }));
    return newProject;
  }, []);

  const addTask = useCallback((projectId: string, taskName: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((project) =>
      project.id === projectId ?
      {
        ...project,
        tasks: [
        ...project.tasks,
        { id: newId(), name: taskName, timesheets: [] }]

      } :
      project
      )
    }));
  }, []);

  const addTimesheet = useCallback(
    (
    projectId: string,
    taskId: string,
    start: number,
    end: number,
    note?: string) =>
    {
      const timesheet: Timesheet = {
        id: newId(),
        start,
        end,
        duration: end - start,
        note
      };

      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((project) =>
        project.id === projectId ?
        {
          ...project,
          tasks: project.tasks.map((task) =>
          task.id === taskId ?
          { ...task, timesheets: [...task.timesheets, timesheet] } :
          task
          )
        } :
        project
        )
      }));
    },
    []
  );

  const updateTimesheet = useCallback(
    (
    projectId: string,
    taskId: string,
    timesheetId: string,
    updates: Partial<Omit<Timesheet, "id">>) =>
    {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((project) =>
        project.id === projectId ?
        {
          ...project,
          tasks: project.tasks.map((task) =>
          task.id === taskId ?
          {
            ...task,
            timesheets: task.timesheets.map((timesheet) =>
            timesheet.id === timesheetId ?
            { ...timesheet, ...updates } :
            timesheet
            )
          } :
          task
          )
        } :
        project
        )
      }));
    },
    []
  );

  return {
    ...state,
    addProject,
    addTask,
    addTimesheet,
    updateTimesheet
  };
};