export const cx = (...classes) => classes.filter(Boolean).join(' ')
export const statusColor = (status) => ({
    'En Ruta': 'warning',
    'Entregado': 'success',
    'Offline': 'slate',
    'Online': 'success'
}[status] || 'slate')