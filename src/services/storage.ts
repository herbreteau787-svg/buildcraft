import { Project } from "@/types";
const KEY = "buildcraft_projects";
export const storage = {
  getProjects: (): Project[] => JSON.parse(localStorage.getItem(KEY) || "[]"),
  saveProjects: (p: Project[]) => localStorage.setItem(KEY, JSON.stringify(p)),
  addProject: (p: Project) => { const ps = storage.getProjects(); ps.push(p); storage.saveProjects(ps); },
  getLocaux: (): any[] => JSON.parse(localStorage.getItem("cvc_locaux2") || "[]"),
  saveLocaux: (l: any[]) => localStorage.setItem("cvc_locaux2", JSON.stringify(l)),
  getActiveProjectId: (): string | null => localStorage.getItem("buildcraft_active_project"),
  setActiveProjectId: (id: string) => localStorage.setItem("buildcraft_active_project", id),
  getActiveProject: (): Project | null => {
    const id = localStorage.getItem("buildcraft_active_project");
    return storage.getProjects().find(p => p.id === id) || null;
  },
};