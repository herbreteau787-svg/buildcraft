import { Project } from "@/types";
const KEY = "buildcraft_projects";
export const storage = {
  getProjects: (): Project[] => JSON.parse(localStorage.getItem(KEY) || "[]"),
  saveProjects: (p: Project[]) => localStorage.setItem(KEY, JSON.stringify(p)),
  addProject: (p: Project) => { const ps = storage.getProjects(); ps.push(p); storage.saveProjects(ps); },
};