import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import Image from 'next/image';

const portfolio = [
  { ativo: "NVIDIA (NVDA)", setor: "IA / Chips", valor: 15000 },
  { ativo: "Palantir (PLTR)", setor: "Big Data / Defesa", valor: 10000 },
  { ativo: "ASML", setor: "Semicondutores", valor: 10000 },
  { ativo: "MercadoLibre (MELI)", setor: "E-commerce LATAM", valor: 10000 },
  { ativo: "UiPath (PATH)", setor: "Automação IA", valor: 10000 },
  { ativo: "iShares Clean Energy ETF", setor: "Energia limpa", valor: 10000 },
  { ativo: "MSCI World ETF", setor: "Diversificação Global", valor: 10000 },
  { ativo: "Vanguard Real Estate ETF", setor: "Imobiliário USA", valor: 10000 },
  { ativo: "Alphabet (GOOGL)", setor: "Big Tech", valor: 7500 },
  { ativo: "Microsoft (MSFT)", setor: "Cloud + IA", valor: 7500 }
];

const COLORS = ["#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#0088FE", "#d7263d", "#52b788", "#5f0f40", "#f4a261", "#264653"];

export default function Dashboard() {
  const total = portfolio.reduce((acc, a) => acc + a.valor, 0);

  const sugestoesJeronimo = [
    "📉 Vende UiPath — volatilidade excessiva.",
    "📈 Compra mais ASML — força técnica em alta.",
    "🔁 Reduz Palantir, reforça NVIDIA.",
    "🧠 Considera entrada em Broadcom (AVGO)."
  ];

  const [showSugestoes, setShowSugestoes] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-zinc-800 text-white p-8 font-sans">
      <header className="mb-10 text-center">
        <div className="mx-auto w-24 h-24 mb-4">
          <Image
            src="/genyon-logo-gold.png"
            alt="GENYON Capital Logo"
            width={96}
            height={96}
            className="mx-auto"
          />
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-yellow-400">GENYON CAPITAL</h1>
        <p className="mt-2 text-lg text-zinc-400 italic">Gerido por Jerónimo — inteligência estratégica ao serviço do teu património</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolio.map((ativo, idx) => (
          <Card key={idx} className="bg-zinc-900 border-zinc-700 shadow-md hover:shadow-xl transition-shadow">
            <CardContent className="p-4">
              <h2 className="text-xl font-semibold text-white">{ativo.ativo}</h2>
              <p className="text-sm text-zinc-400">{ativo.setor}</p>
              <p className="text-xl mt-2 font-bold text-green-400">{ativo.valor.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="mt-12 text-center">
        <h2 className="text-3xl font-bold mb-2">Total da Carteira</h2>
        <p className="text-4xl text-green-500">{total.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}</p>
      </section>

      <section className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-2xl font-bold mb-4">Distribuição por Ativo</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={portfolio} dataKey="valor" nameKey="ativo" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                {portfolio.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col justify-center">
          <Button className="w-full mb-4" onClick={() => setShowSugestoes(!showSugestoes)}>
            {showSugestoes ? "Esconder Sugestões de Jerónimo" : "Ver Sugestões de Jerónimo"}
          </Button>

          {showSugestoes && (
            <ul className="mt-4 list-disc list-inside text-zinc-300 space-y-2">
              {sugestoesJeronimo.map((s, i) => (
                <li key={i} className="text-lg">{s}</li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <footer className="mt-20 text-center text-zinc-500 text-sm">
        GENYON CAPITAL © {new Date().getFullYear()} — Powered by Jerónimo
      </footer>
    </div>
  );
}