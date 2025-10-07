// src/pages/Containers.jsx
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Table from '../components/Table'
import StatusBadge from '../components/StatusBadge'
import { containers } from '../data/mock'

export default function Containers() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  // columnas de la tabla
  const columns = [
    { key: 'id', header: 'Identificador', render: (v) => <span className="text-blue-300 font-medium">{v}</span> },
    { key: 'destino', header: 'Destino' },
    { key: 'estado', header: 'Estado', render: (v) => <StatusBadge status={v} /> },
    { key: 'sensor', header: 'Estado sensor', render: (v) => <StatusBadge status={v} /> },
    { key: 'llegada', header: 'Día llegada' },
  ]

  // normaliza texto para búsquedas (case-insensitive y sin acentos)
  const norm = (s) =>
    String(s ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

  // filtra resultados
  const filtered = useMemo(() => {
    const term = norm(q)
    if (!term) return containers
    return containers.filter((c) => {
      const hay = [
        c.id,
        c.destino,
        c.estado,
        c.sensor,
        c.llegada,
      ].some((field) => norm(field).includes(term))
      return hay
    })
  }, [q])

  return (
    <div className="space-y-4">
      {/* Barra superior: buscador + acción */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar Container"
            className="h-10 px-3 rounded-xl bg-slate-900/60 border border-slate-700 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />
          {q && (
            <button className="btn btn-ghost" onClick={() => setQ('')}>
              Limpiar
            </button>
          )}
        </div>
        <button className="btn btn-primary">+ Agregar</button>
      </div>

      {/* Tabla */}
      <Table
        columns={columns}
        data={filtered}
        onRowClick={(row) => navigate(`/containers/${row.id}`)}
      />

      {/* Pie: contador de resultados */}
      <div className="text-xs text-base-sub">
        {filtered.length} resultado{filtered.length === 1 ? '' : 's'}
      </div>
    </div>
  )
}
