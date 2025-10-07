// src/pages/Profile.jsx
export default function Profile() {
  return (
    <div className="space-y-6">
      {/* Hero compacto */}
      <div className="card p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold">Perfil</h1>
            <p className="text-base-sub mt-1">
              Esta sección está en construcción. Aquí verás tu información y ajustes de cuenta.
            </p>
          </div>
          <button className="btn btn-primary">Editar Perfil</button>
        </div>
      </div>

      {/* Grid para reducir el vacío y equilibrar la composición */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Columna 1 */}
        <div className="space-y-6">
          <div className="card p-5">
            <div className="text-base-sub mb-2">Información</div>
            <div className="text-sm space-y-2">
              <div className="flex justify-between"><span>Nombre</span><span className="text-base-sub">—</span></div>
              <div className="flex justify-between"><span>Email</span><span className="text-base-sub">—</span></div>
              <div className="flex justify-between"><span>Rol</span><span className="text-base-sub">—</span></div>
            </div>
          </div>
          <div className="card p-5">
            <div className="text-base-sub mb-2">Preferencias</div>
            <ul className="text-sm space-y-2">
              <li>Idioma: <span className="text-base-sub">—</span></li>
              <li>Tema: <span className="text-base-sub">Oscuro</span></li>
              <li>Zona horaria: <span className="text-base-sub">—</span></li>
            </ul>
          </div>
        </div>

        {/* Columna 2 */}
        <div className="space-y-6">
          <div className="card p-5">
            <div className="text-base-sub mb-2">Organización</div>
            <ul className="text-sm space-y-2">
              <li>Empresa: <span className="text-base-sub">Empresa X</span></li>
              <li>Miembros: <span className="text-base-sub">—</span></li>
              <li>Plan: <span className="text-base-sub">—</span></li>
            </ul>
          </div>
          <div className="card p-5">
            <div className="text-base-sub mb-2">Notificaciones</div>
            <ul className="text-sm space-y-2">
              <li>Correo: <span className="text-base-sub">—</span></li>
              <li>Push: <span className="text-base-sub">—</span></li>
              <li>Alertas críticas: <span className="text-base-sub">—</span></li>
            </ul>
          </div>
        </div>

        {/* Columna 3 */}
        <div className="space-y-6">
          <div className="card p-5">
            <div className="text-base-sub mb-2">Seguridad</div>
            <ul className="text-sm space-y-2">
              <li>2FA: <span className="text-base-sub">—</span></li>
              <li>Último acceso: <span className="text-base-sub">—</span></li>
              <li>Sesiones activas: <span className="text-base-sub">—</span></li>
            </ul>
          </div>
          <div className="card p-5">
            <div className="text-base-sub mb-2">Integraciones</div>
            <p className="text-sm text-base-sub">Pronto podrás conectar servicios y exportar datos.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
