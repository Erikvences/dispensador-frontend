import { useEffect, useState } from "react";
import { Search, AlertTriangle, Lock, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";
import usuarioService from "../../services/usuarioService";
import BottomNavAdmin from "../../components/admin/BottomNavAdmin";
import SideMenuAdmin from "../../components/admin/SideMenuAdmin";
import R5IncidenciasYBloqueos from "../../components/admin/R5IncidenciasYBloqueos";

function IncidenciasAdmin() {
  const [usuarios, setUsuarios] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [datosR5, setDatosR5] = useState({});

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    setCargando(true);
    setError("");
    try {
      const response = await usuarioService.listar();
      const usuariosFiltrados = response.data.filter(u => u.clvRol === "ROL002" || u.clvRol === "ROL003");
      setUsuarios(usuariosFiltrados);
      setDatosR5({});
      const resultados = await Promise.all(usuariosFiltrados.map(async (usuario) => {
        try {
          return [usuario.clvUsuario, await usuarioService.obtenerDatosR5(usuario.clvUsuario)];
        } catch (err) {
          console.error("Error cargando datos R5:", usuario.clvUsuario, err);
          return [usuario.clvUsuario, { error: true }];
        }
      }));
      setDatosR5(Object.fromEntries(resultados));
    } catch (err) {
      console.error("Error cargando usuarios:", err);
      setError("No se pudieron cargar los usuarios");
    } finally {
      setCargando(false);
    }
  };

  const cargarDatosR5 = async (clvUsuario) => {
    try {
      const datos = await usuarioService.obtenerDatosR5(clvUsuario);
      setDatosR5(prev => ({
        ...prev,
        [clvUsuario]: datos
      }));
    } catch (err) {
      console.error("Error cargando datos R5:", err);
      setDatosR5(prev => ({ ...prev, [clvUsuario]: { error: true } }));
    }
  };

  const toggleUsuario = (usuario) => {
    if (usuarioSeleccionado?.clvUsuario === usuario.clvUsuario) {
      setUsuarioSeleccionado(null);
    } else {
      setUsuarioSeleccionado(usuario);
      if (!datosR5[usuario.clvUsuario] || datosR5[usuario.clvUsuario].error) {
        cargarDatosR5(usuario.clvUsuario);
      }
    }
  };

  const usuariosFiltrados = usuarios.filter(u =>
    datosR5[u.clvUsuario]?.incidencias?.length > 0 &&
    (u.nombreusu + " " + u.apepatusu + " " + u.apematusu + " " + u.matriculausu)
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );
  const consultasFallidas = usuarios.filter(u => datosR5[u.clvUsuario]?.error).length;

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <SideMenuAdmin open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="p-5">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Incidencias y Bloqueos</h1>
          <button
            onClick={cargarUsuarios}
            disabled={cargando}
            className="p-2 hover:bg-gray-200 rounded-lg transition disabled:opacity-50"
          >
            <RefreshCw size={20} className={cargando ? "animate-spin" : ""} />
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p className="text-red-700">{error}</p>
          </div>
        )}
        {!cargando && consultasFallidas > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p className="text-red-700">
              No se pudo consultar el estado de {consultasFallidas} usuario{consultasFallidas !== 1 ? "s" : ""}.
              Usa el botón de actualizar para intentar de nuevo.
            </p>
          </div>
        )}

        {/* Buscador */}
        <div className="relative mb-6">
          <Search size={20} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar usuario..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {cargando ? (
          <p className="text-gray-500 text-center py-8">Cargando usuarios...</p>
        ) : usuariosFiltrados.length === 0 ? (
          !error && consultasFallidas === 0 && (
            <p className="text-gray-500 text-center py-8">No hay usuarios con incidencias que coincidan con la búsqueda.</p>
          )
        ) : (
          <div className="space-y-3">
            {usuariosFiltrados.map((usuario) => {
              const datos = datosR5[usuario.clvUsuario];
              const tieneIncidencias = datos?.incidencias?.length > 0;
              const estaBloqueado = Boolean(datos?.bloqueo);

              return (
                <div key={usuario.clvUsuario}>
                  <button
                    onClick={() => toggleUsuario(usuario)}
                    className="w-full bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">
                          {usuario.nombreusu} {usuario.apepatusu} {usuario.apematusu}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {usuario.clvUsuario} • {usuario.matriculausu || "Visitante"}
                        </p>
                        <div className="flex gap-2 mt-2">
                          {tieneIncidencias && (
                            <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">
                              <AlertTriangle size={14} />
                              {datos.incidencias.length} incidencia{datos.incidencias.length !== 1 ? "s" : ""}
                            </span>
                          )}
                          {estaBloqueado && (
                            <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                              <Lock size={14} />
                              Bloqueado
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-gray-400">
                        {usuarioSeleccionado?.clvUsuario === usuario.clvUsuario ? (
                          <ChevronUp size={24} />
                        ) : (
                          <ChevronDown size={24} />
                        )}
                      </div>
                    </div>
                  </button>

                  {usuarioSeleccionado?.clvUsuario === usuario.clvUsuario && (
                    <div className="bg-white border border-t-0 border-gray-200 rounded-b-lg p-4">
                      <R5IncidenciasYBloqueos
                        key={usuario.clvUsuario}
                        usuario={usuario}
                        onActualizar={() => cargarDatosR5(usuario.clvUsuario)}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <BottomNavAdmin />
    </div>
  );
}

export default IncidenciasAdmin;
