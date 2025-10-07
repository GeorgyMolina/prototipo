import { useParams, Link } from 'react-router-dom'
import ChartCard from '../components/ChartCard'
import { containers, seriesByContainer } from '../data/mock'
import StatusBadge from '../components/StatusBadge'


function StatCard({ label, value, unit }){
    return (
        <div className="card p-4">
            <div className="text-base-sub">{label}</div>
            <div className="mt-2 text-2xl font-semibold">{value}{unit ? <span className='text-base-sub text-lg ml-1'>{unit}</span> : null}</div>
        </div>
    )
}


export default function ContainerDetail(){
    const { id } = useParams()
    const c = containers.find(x=>x.id===id) || containers[0]
    const s = seriesByContainer[c.id] || seriesByContainer['Container1']


    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">{c.id}</h1>
                    <div className="text-base-sub">Producto: <span className='text-white font-medium'>{c.producto}</span> • Destino: {c.destino}</div>
                </div>
                <Link to="/containers" className="btn btn-ghost">← Volver</Link>
            </div>


            {/* Estado general del contenedor (solo para contexto) */}
            <div className="grid md:grid-cols-3 gap-4">
                <div className="card p-4"><div className="text-base-sub">Estado</div><div className="mt-2"><StatusBadge status={c.estado}/></div></div>
                <div className="card p-4"><div className="text-base-sub">Sensor</div><div className="mt-2"><StatusBadge status={c.sensor}/></div></div>
                <div className="card p-4"><div className="text-base-sub">Llegada Estimada</div><div className="mt-2 font-semibold">{c.llegada}</div></div>
            </div>


            {/* Variables solicitadas */}
            <div className="grid lg:grid-cols-4 gap-4">
                <StatCard label="Temperatura (actual aprox)" value={s.temperatura.at(-1)?.value} unit="°C" />
                <StatCard label="Humedad" value={s.humedad.at(-1)?.value} unit="%" />
                <StatCard label="O₂" value={s.o2.at(-1)?.value} unit="%" />
                <StatCard label="Etileno" value={s.etileno.at(-1)?.value} unit="ppm" />
            </div>


            <div className="grid lg:grid-cols-2 gap-4">
                <ChartCard title="Temperatura (24h)" data={s.temperatura} />
                <ChartCard title="Humedad (24h)" data={s.humedad} />
            </div>


            <div className="grid lg:grid-cols-2 gap-4">
                <ChartCard title="O₂ (24h)" data={s.o2} />
                <ChartCard title="Etileno (24h)" data={s.etileno} />
            </div>


            <div className="grid lg:grid-cols-2 gap-4">
                <div className="card p-4">
                    <div className="text-base-sub mb-2">Apertura de contenedor</div>
                    <div className="grid grid-cols-2 gap-3">
                        <StatCard label="Veces abierto" value={s.door.count} />
                        <StatCard label="Tiempo abierto" value={s.door.totalMinutes} unit="min" />
                    </div>
                </div>
                <div className="card p-4">
                    <div className="text-base-sub mb-2">Conexión a electricidad</div>
                    <div className="grid grid-cols-2 gap-3">
                        <StatCard label="AC conectado" value={s.power.ac ? 'Sí' : 'No'} />
                        <StatCard label="Desconexiones" value={s.power.disconnects} />
                        <StatCard label="Tiempo desconectado" value={s.power.totalMinutes} unit="min" />
                    </div>
                </div>
            </div>
        </div>
    )
}