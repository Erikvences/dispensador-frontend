import { useState, useEffect } from "react";
import { AlertCircle, Lock, AlertTriangle, CheckCircle } from "lucide-react";
import usuarioService from "../../services/usuarioService";

function R5IncidenciasYBloqueos({ usuario, onActualizar }) {
  const [incidencias, setIncidencias] = useState([]);
  const [bloqueoVigente, setBloqueoVigente] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [datosDisponibles, setDatosDisponibles] = useState(false);
  const [confirmandoBloqueo, setConfirmandoBloqueo] = useState(false);
  const [bloqueando, setBloqueando] = useState(false);
  const [desbloqueando, setDesbloqueando] = useState(false);

  const clvUsuario = usuario?.clvUsuario;

  // Cargar datos de R5
  useEffect(() => {
    if (clvUsuario) {
      cargarDatos();
    }
  }, [clvUsuario]);

  const cargarDatos = async () => {
    setCargando(true);
    setError("");
    try {
      const datos = await usuarioService.obtenerDatosR5(clvUsuario);
      setIncidencias(datos.incidencias);
      setBloqueoVigente(datos.bloqueo);
      setDatosDisponibles(true);
    } catch (err) {
      console.error("Error cargando datos R5:", err);
      setDatosDisponibles(false);
      setError("No se pudieron cargar los datos de incidencias y bloqueos");
    } finally {
      setCargando(false);
    }
  };

  const handleBloquear = async () => {
    const clvAdmin = localStorage.getItem("clvUsuario");
    if (!clvAdmin) {
      setError("No se encontró la sesión del administrador. Inicia sesión nuevamente.");
      return;
    }
    setBloqueando(true);
    setError("");
    try {
      const motivo = `Usuario ha alcanzado ${incidencias.length} incidencias por retiro repetido de botella`;
      await usuarioService.bloquearUsuario(clvUsuario, clvAdmin, motivo);
      setConfirmandoBloqueo(false);
      await cargarDatos();
      if (onActualizar) onActualizar();
    } catch (err) {
      const mensaje = err.response?.data?.mensaje || err.response?.data?.message || "Error al bloquear usuario";
      setError(mensaje);
    } finally {
      setBloqueando(false);
    }
  };

  const handleDesbloquear = async () => {
    if (!window.confirm("¿Desbloquear a este usuario? Podrá volver a iniciar sesión.")) {
      return;
    }

    setDesbloqueando(true);
    setError("");
    try {
      await usuarioService.desbloquearUsuario(clvUsuario);
      await cargarDatos();
      if (onActualizar) onActualizar();
    } catch (err) {
      const mensaje = err.response?.data?.mensaje || err.response?.data?.message || "Error al desbloquear usuario";
      setError(mensaje);
    } finally {
      setDesbloqueando(false);
    }
  };

  const puedeSerBloqueado = incidencias.length >= 3 && !bloqueoVigente;

  return (
    <div className="border-t pt-6 mt-6">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <AlertTriangle size={20} />
        Incidencias y Bloqueos
      </h3>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
          <p className="text-red-700 text-sm">{error}</p>
          {!datosDisponibles && (
            <button type="button" onClick={cargarDatos} className="text-red-700 underline text-sm mt-2">
              Reintentar
            </button>
          )}
        </div>
      )}

      {cargando ? (
        <p className="text-gray-500 text-sm">Cargando datos...</p>
      ) : datosDisponibles && (
        <>
          {/* SECCIÓN DE INCIDENCIAS */}
          <div className="mb-6">
            <h4 className="font-semibold text-md mb-3">Historial de Incidencias</h4>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
              <p className="text-sm font-bold text-blue-900">
                Total: {incidencias.length} / 3 incidencias
              </p>
              <p className="text-xs text-blue-700 mt-1">
                {incidencias.length === 0 && "Sin incidencias registradas"}
                {incidencias.length > 0 && incidencias.length < 3 && `${3 - incidencias.length} más para alcanzar límite`}
                {incidencias.length >= 3 && "⚠️ Límite alcanzado. Se puede proceder al bloqueo."}
              </p>
            </div>

            {incidencias.length > 0 ? (
              <div className="space-y-2">
                {incidencias.map((inc, idx) => (
                  <div key={inc.clvIncidencia || idx} className="bg-white border border-gray-200 rounded p-3">
                    <div className="flex items-start gap-2">
                      <AlertCircle size={16} className="text-orange-500 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm">{inc.tipoIncidencia || "Incidencia registrada"}</p>
                        <p className="text-xs text-gray-600 mt-1">{inc.descripcion || "Sin descripción"}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {inc.fechaRegistro ? new Date(inc.fechaRegistro).toLocaleString() : "Sin fecha"}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No hay incidencias registradas para este usuario.</p>
            )}
          </div>

          {/* SECCIÓN DE BLOQUEOS */}
          <div className="mb-6">
            <h4 className="font-semibold text-md mb-3">Estado de Bloqueo</h4>

            {bloqueoVigente ? (
              <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Lock size={20} className="text-red-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <p className="font-bold text-red-900">Usuario Bloqueado</p>
                    <p className="text-sm text-red-800 mt-2">
                      <strong>Motivo:</strong> {bloqueoVigente.motivo || "Bloqueo administrativo"}
                    </p>
                    <p className="text-sm text-red-800 mt-1">
                      <strong>Bloqueo finaliza:</strong>{" "}
                      {bloqueoVigente.fechaFin ? new Date(bloqueoVigente.fechaFin).toLocaleString() : "N/A"}
                    </p>
                    <p className="text-xs text-red-700 mt-2 italic">
                      El usuario no podrá iniciar sesión hasta que se cumpla la fecha de finalización.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleDesbloquear}
                  disabled={desbloqueando}
                  className="mt-4 w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-2 px-4 rounded font-semibold text-sm transition"
                >
                  {desbloqueando ? "Desbloqueando..." : "Desbloquear usuario"}
                </button>
              </div>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  <p className="text-green-800 font-semibold text-sm">Usuario sin bloqueos vigentes</p>
                </div>
              </div>
            )}
          </div>

          {/* BOTÓN PARA BLOQUEAR */}
          {puedeSerBloqueado && !bloqueoVigente && (
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle size={20} className="text-yellow-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="font-bold text-yellow-900">Acción disponible: Bloquear usuario</p>
                  <p className="text-sm text-yellow-800 mt-2">
                    Este usuario ha alcanzado 3 incidencias. Puedes bloquearlo por 7 días como medida administrativa.
                  </p>

                  {!confirmandoBloqueo ? (
                    <button
                      onClick={() => setConfirmandoBloqueo(true)}
                      className="mt-3 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded font-semibold text-sm transition"
                    >
                      Proceder al bloqueo
                    </button>
                  ) : (
                    <div className="mt-3 bg-white rounded p-3 border border-yellow-300">
                      <p className="text-sm font-semibold text-gray-900 mb-3">
                        ⚠️ Confirma: Se bloqueará la cuenta por 7 días (hasta {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()})
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={handleBloquear}
                          disabled={bloqueando}
                          className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white py-2 px-3 rounded font-semibold text-sm transition"
                        >
                          {bloqueando ? "Bloqueando..." : "Confirmar bloqueo"}
                        </button>
                        <button
                          onClick={() => setConfirmandoBloqueo(false)}
                          disabled={bloqueando}
                          className="flex-1 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-300 text-gray-900 py-2 px-3 rounded font-semibold text-sm transition"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default R5IncidenciasYBloqueos;
