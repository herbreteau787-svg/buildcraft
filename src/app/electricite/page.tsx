"use client";
import { useState } from "react";
export default function ElectricitePage() {
  const [puissance, setPuissance] = useState(3000);
  const [tension, setTension] = useState(230);
  const intensite = puissance / tension;
  const disjoncteur = intensite <= 10 ? 10 : intensite <= 16 ? 16 : intensite <= 20 ? 20 : 32;
  const section = intensite <= 10 ? 1.5 : intensite <= 16 ? 2.5 : 4;
  const chute = (2 * 0.017 * 10 * intensite) / (section * 1000) * 100;
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Électricité</h1>
      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col text-sm">Puissance (W)<input type="number" value={puissance} onChange={e=>setPuissance(+e.target.value)} className="border rounded p-2"/></label>
        <label className="flex flex-col text-sm">Tension (V)<input type="number" value={tension} onChange={e=>setTension(+e.target.value)} className="border rounded p-2"/></label>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="border p-3 rounded"><div className="text-sm text-gray-500">Intensité</div><div className="text-xl font-bold">{intensite.toFixed(2)} A</div></div>
        <div className="border p-3 rounded"><div className="text-sm text-gray-500">Disjoncteur</div><div className="text-xl font-bold">{disjoncteur} A</div></div>
        <div className="border p-3 rounded"><div className="text-sm text-gray-500">Section câble</div><div className="text-xl font-bold">{section} mm²</div></div>
        <div className="border p-3 rounded"><div className="text-sm text-gray-500">Chute tension</div><div className="text-xl font-bold">{chute.toFixed(2)} %</div></div>
      </div>
    </main>
  );
}