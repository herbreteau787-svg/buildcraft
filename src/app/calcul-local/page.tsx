"use client";
import { useState } from "react";
import { dimPuissance, dimDebitVent, deperditionG } from "@/lib/cvc";
import { storage } from "@/services/storage";

type L = { id: number; nom: string; surface: number; hauteur: number; deltaT: number; type: string };

export default function CalculLocalPage() {
  const proj = typeof window !== "undefined" ? (require("@/services/storage").storage.getActiveProject()) : null;
  const [locaux, setLocaux] = useState<L[]>(proj?.locaux?.length ? proj.locaux : [{ id: 1, nom: "Local 1", surface: 100, hauteur: 2.5, deltaT: 20, type: "Bureau" }]);
  const [errors, setErrors] = useState<Record<number, string>>({});
  const upd = (id: number, k: keyof L, v: string | number) => {
    const val = +v;
    if (k === "surface" && (isNaN(val) || val <= 0)) { setErrors(e => ({ ...e, [id]: "Surface invalide" })); return; }
    if (k === "hauteur" && (isNaN(val) || val <= 0)) { setErrors(e => ({ ...e, [id]: "Hauteur invalide" })); return; }
    if (k === "deltaT" && (isNaN(val) || val < -20 || val > 50)) { setErrors(e => ({ ...e, [id]: "Température invalide" })); return; }
    setErrors(e => { const { [id]: _, ...rest } = e; return rest; });
    setLocaux(ls => ls.map(l => l.id === id ? { ...l, [k]: v } : l));
  };
  const add = () => setLocaux(ls => [...ls, { id: Date.now(), nom: `Local ${ls.length + 1}`, surface: 50, hauteur: 2.5, deltaT: 20, type: "Bureau" }]);
  const del = (id: number) => setLocaux(ls => ls.filter(l => l.id !== id));
  const totVol = locaux.reduce((s, l) => s + l.surface * l.hauteur, 0);
  const totDep = locaux.reduce((s, l) => s + deperditionG(0.8, l.surface * l.hauteur, l.deltaT), 0);
  const totPuiss = locaux.reduce((s, l) => s + dimPuissance(l.surface, l.type), 0);
  const totVent = locaux.reduce((s, l) => s + dimDebitVent(l.surface * l.hauteur, l.type), 0);
  if (typeof window !== "undefined") {
    const p = storage.getActiveProject();
    if (p) { p.locaux = locaux; storage.saveProjects(storage.getProjects().map(x => x.id === p.id ? p : x)); }
    storage.saveLocaux(locaux);
  }
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Calcul par local</h1>
      {locaux.map(l => (
        <div key={l.id} className="grid grid-cols-6 gap-2 items-end border p-3 rounded">
          <label className="flex flex-col text-sm">Nom<input value={l.nom} onChange={e => upd(l.id, "nom", e.target.value)} className="border rounded p-1" /></label>
          <label className="flex flex-col text-sm">Surface<input type="number" value={l.surface} onChange={e => upd(l.id, "surface", +e.target.value)} className="border rounded p-1" /></label>
          <label className="flex flex-col text-sm">Hauteur<input type="number" value={l.hauteur} onChange={e => upd(l.id, "hauteur", +e.target.value)} className="border rounded p-1" /></label>
          <label className="flex flex-col text-sm">ΔT<input type="number" value={l.deltaT} onChange={e => upd(l.id, "deltaT", +e.target.value)} className="border rounded p-1" /></label>
          <label className="flex flex-col text-sm">Type<select value={l.type} onChange={e => upd(l.id, "type", e.target.value)} className="border rounded p-1"><option>Bureau</option><option>Classe</option><option>Restauration</option></select></label>
          <button onClick={() => del(l.id)} className="bg-red-500 text-white rounded p-1">Suppr</button>
          {errors[l.id] && <div className="col-span-6 text-sm text-red-600">{errors[l.id]}</div>}
          <div className="col-span-6 text-sm text-gray-600">Volume: {(l.surface * l.hauteur).toFixed(1)} m³ | Déperdition: {deperditionG(0.8, l.surface * l.hauteur, l.deltaT).toFixed(0)} W | Puissance: {dimPuissance(l.surface, l.type).toFixed(0)} W | Ventilation: {dimDebitVent(l.surface * l.hauteur, l.type).toFixed(0)} m³/h</div>
        </div>
      ))}
      <button onClick={add} className="bg-blue-600 text-white rounded px-4 py-2">Ajouter local</button>
      <div className="grid grid-cols-4 gap-4">
        <div className="border p-3 rounded"><div className="text-sm text-gray-500">Volume total</div><div className="text-xl font-bold">{totVol.toFixed(1)} m³</div></div>
        <div className="border p-3 rounded"><div className="text-sm text-gray-500">Déperdition totale</div><div className="text-xl font-bold">{totDep.toFixed(0)} W</div></div>
        <div className="border p-3 rounded"><div className="text-sm text-gray-500">Puissance totale</div><div className="text-xl font-bold">{totPuiss.toFixed(0)} W</div></div>
        <div className="border p-3 rounded"><div className="text-sm text-gray-500">Ventilation totale</div><div className="text-xl font-bold">{totVent.toFixed(0)} m³/h</div></div>
      </div>
    </main>
  );
}