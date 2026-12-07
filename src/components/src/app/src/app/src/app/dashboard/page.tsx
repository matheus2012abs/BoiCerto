import { MetricCard } from "@/components/metric-card";

const metrics = [
  ["Total de animais", "Cadastre o rebanho"],
  ["Animais em confinamento", "Cadastre um confinamento"],
  ["Peso médio", "Registre pesagens"],
  ["GMD médio", "Registre duas pesagens"],
  ["Consumo diário", "Cadastre uma dieta"],
  ["Custo por arroba", "Adicione custos"],
];

export default function Dashboard() {
  return (
    <div className="p-6 lg:p-10">
      <header className="mb-8">
        <p className="text-sm text-[#4d8b63]">Visão geral</p>
        <h1 className="text-3xl font-bold text-[#12372a]">Dashboard</h1>
        <p className="mt-2 text-slate-500">
          Cadastre seus dados para acompanhar a operação.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map(([title, description]) => (
          <MetricCard key={title} title={title} description={description} />
        ))}
      </section>

      <section className="mt-6 rounded-2xl border bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-[#12372a]">
          Seus indicadores aparecerão aqui
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Comece cadastrando uma propriedade e seu rebanho.
        </p>
      </section>
    </div>
  );
}
