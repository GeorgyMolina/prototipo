import KpiCard from '../components/KpiCard'
import ColdChainGauge from '../components/ColdChainGauge'
import { containers } from '../data/mock'

export default function Home() {
  const exitosas = 90

  const activos = containers.filter(c => c.estado !== 'Entregado').length
  const enRuta = containers.filter(c => c.estado === 'En Ruta').length
  const offline = containers.filter(c => c.sensor === 'Offline').length
  const entregados = containers.filter(c => c.estado === 'Entregado').length

  // Solo exportaciones que están En Ruta
  const enRutaRows = containers.filter(c => c.estado === 'En Ruta')

  // Cargamentos personalizados
  const cargamentos = {
    Container1: 'Cerezas',
    Container3: 'Manzanas',
    Container4: 'Cerezas'
  }

  return (
    <div className="space-y-6 p-4">
      {/* KPIs superiores */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Contenedores Activos" value={activos} icon={<span>🌍</span>} />
        <KpiCard label="En Ruta" value={enRuta} icon={<span>🚚</span>} />
        <KpiCard label="Entregados" value={entregados} icon={<span>✅</span>} />
        <KpiCard label="Sensores Offline" value={offline} icon={<span>📡</span>} />
      </div>

      {/* Tres tarjetas en una fila: Gauge + Alertas + Exportaciones En Ruta */}
      <div className="grid lg:grid-cols-3 gap-6 items-stretch">
        {/* Gauge */}
        <ColdChainGauge
          value={exitosas}
          fluid
          className="h-full"
          title="Cadenas de Frío Exitosas"
          subtitle="De todas las exportaciones"
        />

        {/* Alertas */}
        <div className="card p-4 h-full flex flex-col">
          <div className="text-base-sub mb-3 font-semibold">Últimas Alertas</div>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between items-center">
              <span>Container3 • Temp fuera de rango</span>
              <span className="badge bg-red-500/20 text-red-300">Alta</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Container2 • Sensor offline</span>
              <span className="badge bg-yellow-500/20 text-yellow-300">Media</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Container5 • Puerta abierta</span>
              <span className="badge bg-green-500/20 text-green-300">Resuelta</span>
            </li>
          </ul>
          <div className="mt-auto" />
        </div>

        {/* Exportaciones Actuales (solo En Ruta) */}
        <div className="card p-0 h-full overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
            <div className="text-sm font-semibold">Exportaciones Actuales</div>
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 grid place-items-center">
              <span className="text-blue-300">⚓</span>
            </div>
          </div>

          <table className="w-full text-sm">
            <thead className="text-base-sub">
              <tr>
                <th className="text-left px-4 py-2">Container</th>
                <th className="text-left px-4 py-2">Cargamento</th>
                <th className="text-left px-4 py-2">Destino</th>
              </tr>
            </thead>
            <tbody>
              {enRutaRows.map((c) => (
                <tr key={c.id} className="border-t border-slate-800">
                  <td className="px-4 py-3">{c.id}</td>
                  <td className="px-4 py-3">{cargamentos[c.id] || '—'}</td>
                  <td className="px-4 py-3">{c.destino}</td>
                </tr>
              ))}
              {enRutaRows.length === 0 && (
                <tr>
                  <td className="px-4 py-4 text-base-sub" colSpan={3}>
                    No hay exportaciones en ruta por ahora.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
