import Link from "next/link";
export default function Home() {
  const items = [
    { href: "/projets", label: "Nouveau projet" },
    { href: "/calcul", label: "Module CVC" },
    { href: "/plomberie", label: "Module Plomberie" },
    { href: "/electricite", label: "Module Électricité" },
    { href: "/economie", label: "Module Économie" },
    { href: "/export", label: "Exports PDF" },
    { href: "/synthese", label: "Synthèse projet" },
  ];
  return (
    <main className="p-6 max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">BuildCraft</h1>
      <p className="text-gray-500">Dashboard applicatif</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {items.map(i => (
          <Link key={i.href} href={i.href} className="border rounded p-4 hover:bg-gray-50">
            <div className="font-semibold">{i.label}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}