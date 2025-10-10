// src/pages/Containers.jsx
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Table from '../components/Table'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'
import { containers as seed } from '../data/mock'

const ESTADOS  = ['En Ruta', 'Entregado']
const SENSORES = ['Online', 'Offline']

export default function Containers() {
  const navigate = useNavigate()

  // 🔹 Estado local: partimos desde el mock original
  const [rows, setRows] = useState(seed)

  // 🔹 Búsqueda
  const [q, setQ] = useState('')

  // 🔹 Modal & Form
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    id: '',
    destino: '',
    producto: '',
    estado: ESTADOS[0],
    sensor: SENSORES[0],
    llegada: '',
  })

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

  // filtra resultados (AHORA sobre rows, no sobre containers fijos)
  const filtered = useMemo(() => {
    const term = norm(q)
    if (!term) return rows
    return rows.filter((c) => {
      const hay = [c.id, c.destino, c.estado, c.sensor, c.llegada]
        .some((field) => norm(field).includes(term))
      return hay
    })
  }, [q, rows])

  // abrir modal
  const onOpen = () => {
    setForm({ id: '', destino: '', producto: '', estado: ESTADOS[0], sensor: SENSORES[0], llegada: '' })
    setOpen(true)
  }

  // cambio inputs
  const onChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  // guardar
  const onSubmit = (e) => {
    e.preventDefault()
    // Validación mínima
    if (!form.id.trim() || !form.destino.trim() || !form.producto.trim() || !form.llegada) {
      alert('Completa Identificador, Destino, Producto y Día llegada.')
      return
    }
    if (rows.some(r => r.id === form.id.trim())) {
      alert('Ya existe un container con ese Identificador.')
      return
    }

    setSaving(true)
    setTimeout(() => {
      const newRow = {
        id: form.id.trim(),
        sensorId: form.sensorId.trim(),
        destino: form.destino.trim(),
        estado: form.estado,
        sensor: form.sensor,
        llegada: form.llegada,
        producto: form.producto.trim(),
        minimaT: form.producto.trim(),
        maximaT: form.producto.trim(),
        O2: form.producto.trim(),
        humedad: form.producto.trim(),
        maximoE: form.producto.trim(),
      }
      setRows(prev => [newRow, ...prev])
      setSaving(false)
      setOpen(false)
      // Si quieres ir directo al detalle:
      // navigate(`/containers/${newRow.id}`)
    }, 250)
  }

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
        <button className="btn btn-primary" onClick={onOpen}>+ Agregar</button>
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

      {/* Modal Agregar */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Agregar Nuevo Container"
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setOpen(false)}>Cancelar</button>
            <button className="btn btn-primary" onClick={onSubmit} disabled={saving}>
              {saving ? 'Guardando…' : 'Guardar'}
            </button>
          </>
        }
      >
        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div>
            <label className="text-xs text-base-sub">Identificador</label>
            <input
              name="id"
              value={form.id}
              onChange={onChange}
              placeholder="ContainerX"
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-base-sub">ID Sensor</label>
            <input
              name="sensorId"
              value={form.sensorId}
              onChange={onChange}
              placeholder="XXXX-XXXX"
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-base-sub">Destino</label>
            <input
              name="destino"
              value={form.destino}
              onChange={onChange}
              placeholder="País"
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-base-sub">Producto</label>
            <input
              name="producto"
              value={form.producto}
              onChange={onChange}
              placeholder="Alimento"
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-base-sub">Temperatura Mínima (°C)</label>
            <input
              name="minimaT"
              value={form.minimaT}
              onChange={onChange}
              placeholder="X °C"
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-base-sub">Temperatura Máxima (°C)</label>
            <input
              name="maximaT"
              value={form.maximaT}
              onChange={onChange}
              placeholder="X °C"
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-base-sub">Porcentaje Humedad</label>
            <input
              name="humedad"
              value={form.humedad}
              onChange={onChange}
              placeholder="X %"
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-base-sub">Porcentaje Oxígeno</label>
            <input
              name="O2"
              value={form.O2}
              onChange={onChange}
              placeholder="X %"
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-base-sub">Etileno Máximo (ppm)</label>
            <input
              name="maximoE"
              value={form.maximoE}
              onChange={onChange}
              placeholder="X ppm"
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-base-sub">Día llegada</label>
            <input
              type="date"
              name="llegada"
              value={form.llegada}
              onChange={onChange}
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-base-sub">Estado</label>
            <select
              name="estado"
              value={form.estado}
              onChange={onChange}
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            >
              {ESTADOS.map(e => <option key={e} value={e}>{e}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-base-sub">Sensor</label>
            <select
              name="sensor"
              value={form.sensor}
              onChange={onChange}
              className="mt-1 w-full rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 outline-none"
            >
              {SENSORES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </form>
      </Modal>
    </div>
  )
}
