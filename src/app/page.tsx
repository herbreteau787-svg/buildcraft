export default function Home() {
  return (
    <main className="p-8 max-w-5xl mx-auto space-y-8">
      <section className="text-center space-y-2">
        <h1 className="text-4xl font-bold">BuildCraft</h1>
        <p className="text-gray-500">Outils de calcul et dimensionnement pour le bâtiment</p>
      </section>
      <section className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { t: "Calcul CVC", d: "Déperditions, charges, puissances" },
          { t: "Plomberie", d: "Réseaux, DN, vitesses" },
          { t: "Synthèse projet", d: "Récapitulatif global" },
          { t: "Export PDF", d: "Note de calcul" },
          { t: "Estimation coûts", d: "Ratios €/m², €/kW" },
        ].map(x => (
          <div key={x.t} className="border p-4 rounded">
            <h2 className="font-semibold">{x.t}</h2>
            <p className="text-sm text-gray-500">{x.d}</p>
          </div>
        ))}
      </section>
    </main>
  );
}