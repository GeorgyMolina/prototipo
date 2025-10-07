import { LineChart, Line, YAxis, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'


export default function ChartCard({ title, data, dataKey='value', height=260 }){
    return (
        <div className="card p-4">
            <div className="mb-3 text-base-sub">{title}</div>
            <div style={{height}}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
                        <CartesianGrid stroke="rgba(148,163,184,0.2)" strokeDasharray="3 3" />
                        <XAxis dataKey="t" stroke="#9CA3AF" tick={{fontSize: 12}}/>
                        <YAxis stroke="#9CA3AF" tick={{fontSize: 12}}/>
                        <Tooltip contentStyle={{background:'#0f172a', border:'1px solid #334155', borderRadius:12}}/>
                        <Line type="monotone" dataKey={dataKey} stroke="#22d3ee" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}