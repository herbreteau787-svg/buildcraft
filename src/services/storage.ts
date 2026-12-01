import { Project } from "@/types";
const KEY = "buildcraft_projects";
export const storage = {
  getProjects: (): Project[] => JSON.parse(localStorage.getItem(KEY) || "[]"),
  saveProjects: (p: Project[]) => localStorage.setItem(KEY, JSON.stringify(p)),
  addProject: (p: Project) => { const ps = storage.getProjects(); ps.push(p); storage.saveProjects(ps); },
  getLocaux: (): any[] => JSON.parse(localStorage.getItem("cvc_locaux2") || "[]"),
  saveLocaux: (l: any[]) => localStorage.setItem("cvc_locaux2", JSON.stringify(l)),
};