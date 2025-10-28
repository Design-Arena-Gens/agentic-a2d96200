interface StatCardProps {
  label: string;
  value: string;
  trend?: string;
  icon?: React.ReactNode;
}

export default function StatCard({ label, value, trend, icon }: StatCardProps) {
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        {icon ? <span className="text-brand-500">{icon}</span> : null}
      </div>
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
      {trend ? <p className="text-xs text-brand-600">{trend}</p> : null}
    </div>
  );
}
