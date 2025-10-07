import { useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  // Detectar si estamos en el detalle de un container
  const isContainerDetail = location.pathname.startsWith("/containers/");

  return (
    <header className="flex justify-between items-center w-full px-6 py-4 bg-[#0E1625] border-b border-[#1C2230]">
      <h1 className="text-2xl font-semibold text-white">
        {getPageTitle(location.pathname)}
      </h1>

      <div className="flex items-center gap-3">
        

        {/* Mostrar Exportar solo en detalle de container */}
        {isContainerDetail && (
          <button
            className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            onClick={() => alert("Exportando datos del contenedor...")}
          >
            Exportar
          </button>
        )}
      </div>
    </header>
  );
}

// Opcional: función auxiliar para mostrar título dinámico
function getPageTitle(path) {
  if (path === "/") return "Panel General";
  if (path.startsWith("/containers/")) return "Detalle de Contenedor";
  if (path === "/containers") return "Containers";
  if (path === "/perfil") return "Perfil";
  return "";
}
