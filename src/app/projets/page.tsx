"use client";
import { useState } from "react";
import { storage } from "@/services/storage";
import { Project } from "@/types";
export default function ProjetsPage() {
  const [projets, setProjets] = useState<Project[]>(storage.getProjects());
  const [form, setForm] = useState({ nom: "", client: "", adresse: "", type: "Bureau" });
  const refresh = () => setProjets(storage.getProjects());
  const add = () => { storage.addProject({ id: String(Date.now()), ...form, locaux: [] }); refresh(); setForm({ nom: "", client: "", adresse: "", type: "Bureau" }); };
  const del = (id: string) => { storage.saveProjects(storage.getProjects().filter(p => p.id !== id)); refresh(); };
  const dup = (p: Project) => { storage.addProject({ ...p, id: String(Date.now()), nom: p.nom + " (copie)" }); refresh(); };
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Projets</h1>
      <div className="grid grid-cols-4 gap-2">
        <input placeholder="Nom" value={form.nom} onChange={e=>setForm({...form,nom:e.target.value})} className="border rounded p-2"/>
        <input placeholder="Client" value={form.client} onChange={e=>setForm({...form,client:e.target.value})} className="border rounded p-2"/>
        <input placeholder="Adresse" value={form.adresse} onChange={e=>setForm({...form,adresse:e.target.value})} className="border rounded p-2"/>
        <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className="border rounded p-2"><option>Bureau</option><option>Logement</option><option>ERP</option></select>
      </div>
      <button onClick={add} className="bg-blue-600 text-white rounded px-4 py-2">Créer projet</button>
      <ul className="space-y-1">{projets.map(p=><li key={p.id} className="border p-2 rounded flex justify-between"><span>{p.nom} - {p.client} - {p.adresse} ({p.type})</span><span className="space-x-2"><button onClick={()=>del(p.id)} className="text-red-500">Suppr</button><button onClick={()=>dup(p)} className="text-blue-500">Dupliquer</button></span></li>)}</ul>
    </main>
  );
}