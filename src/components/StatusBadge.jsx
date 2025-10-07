import { cx } from '../theme'
export default function StatusBadge({ status }){
    const map = {
        'En Ruta': 'bg-yellow-500/20 text-yellow-300',
        'Entregado': 'bg-green-500/20 text-green-300',
        'Offline': 'bg-slate-500/20 text-slate-300',
        'Online': 'bg-emerald-500/20 text-emerald-300',
    }
    return <span className={cx('badge', map[status] || 'bg-slate-700 text-slate-300')}>{status}</span>
}