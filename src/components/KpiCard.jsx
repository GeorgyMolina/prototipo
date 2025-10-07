// src/components/KpiCard.jsx
export default function KpiCard({ icon, label, value, sub }) {
  return (
    <div className="card p-3 lg:p-4"> {/* antes p-4 lg:p-5 */}
      <div className="flex items-center gap-2 text-sm text-base-sub"> {/* antes gap-3 text-base-sub */}
        <span className="text-blue-400 text-lg">{icon}</span> {/* icono más chico */}
        <span>{label}</span>
      </div>
      <div className="mt-2 text-2xl font-semibold">{value}</div> {/* antes mt-3 text-3xl */}
      {sub && <div className="mt-1 text-xs text-base-sub">{sub}</div>} {/* texto más pequeño */}
    </div>
  )
}
