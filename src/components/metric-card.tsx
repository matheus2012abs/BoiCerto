type Props = {
  title: string;
  value?: string;
  description: string;
};

export function MetricCard({ title, value, description }: Props) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <strong className="mt-2 block text-2xl text-[#12372a]">
        {value ?? "Sem dados"}
      </strong>
      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  );
}
