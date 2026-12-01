import { Project } from "@/types";
const KEY = "buildcraft_projects";
const canUseStorage = () => typeof window !== "undefined";
export const storage = {
  getProjects: (): Project[] => canUseStorage() ? JSON.parse(localStorage.getItem(KEY) || "[]") : [],
  saveProjects: (p: Project[]) => { if (canUseStorage()) localStorage.setItem(KEY, JSON.stringify(p)); },
  addProject: (p: Project) => { const ps = storage.getProjects(); ps.push(p); storage.saveProjects(ps); },
  getLocaux: (): any[] => canUseStorage() ? JSON.parse(localStorage.getItem("cvc_locaux2") || "[]") : [],
  saveLocaux: (l: any[]) => { if (canUseStorage()) localStorage.setItem("cvc_locaux2", JSON.stringify(l)); },
  getActiveProjectId: (): string | null => canUseStorage() ? localStorage.getItem("buildcraft_active_project") : null,
  setActiveProjectId: (id: string) => { if (canUseStorage()) localStorage.setItem("buildcraft_active_project", id); },
  getActiveProject: (): Project | null => {
    const id = storage.getActiveProjectId();
    return storage.getProjects().find(p => p.id === id) || null;
  },
};