import { NavLink } from 'react-router-dom'


const Item = ({ to, icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition border ${isActive
        ? 'bg-slate-800/70 border-blue-600 shadow-soft'
        : 'border-transparent hover:bg-slate-800/40'} `}
    >
        <span className="text-blue-400">{icon}</span>
        <span className="text-base-sub">{label}</span>
    </NavLink>
)


export default function Sidebar(){
    return (
        <aside className="h-screen sticky top-0 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-800 p-5 space-y-4">
            <div className="px-2 py-3">
                <div className="flex items-center gap-2 text-xl font-semibold"><span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">X</span> Empresa X</div>
            </div>
            <nav className="space-y-2">
                <Item to="/" label="Panel General" icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l9 8h-3v9h-5v-6H11v6H6v-9H3z"/></svg>
                }/>
                <Item to="/containers" label="Containers" icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 7h18v10H3zM7 3h10v3H7z"/></svg>
                }/>
                <Item to="/profile" label="Perfil" icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.418 0-8 2.239-8 5v3h16v-3c0-2.761-3.582-5-8-5z"/></svg>
                }/>
            </nav>
        </aside>
    )
}