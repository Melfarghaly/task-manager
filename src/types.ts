export type Timesheet = {
  id: string;
  start: number; // epoch ms
  end: number; // epoch ms
  duration: number; // ms
  note?: string;
};

export type Task = {
  id: string;
  name: string;
  timesheets: Timesheet[];
};

export type Project = {
  id: string;
  name: string;
  tasks: Task[];
};

export type AppState = {
  projects: Project[];
};

export const newId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto)
  return crypto.randomUUID();
  return `id_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
};