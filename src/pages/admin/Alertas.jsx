import { useEffect, useState } from "react";
import { AlertTriangle, Bell, Check, RefreshCw } from "lucide-react";
import HeaderAdmin from "../../components/admin/HeaderAdmin";
import SideMenuAdmin from "../../components/admin/SideMenuAdmin";
import BottomNavAdmin from "../../components/admin/BottomNavAdmin";
import AlertasEnVivo from "../../components/admin/AlertasEnVivo";
import adminService from "../../services/adminService";

function Alertas() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [notificaciones, setNotificaciones] = useState([]);
    const [pendientes, setPendientes] = useState(0);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    async function cargarNotificaciones() {
        try {
            setError("");
            const response = await adminService.notifications();
            setNotificaciones(response.data.notificaciones || []);
            setPendientes(response.data.pendientes || 0);
        } catch (requestError) {
            console.error("No se pudo cargar el historial de alertas", requestError);
            setError("No se pudo cargar el historial de alertas.");
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarNotificaciones();
    }, []);

    async function marcarComoLeida(id) {
        try {
            await adminService.markNotificationRead(id);
            await cargarNotificaciones();
        } catch (requestError) {
            console.error("No se pudo marcar la alerta", requestError);
        }
    }

    function estiloPorTipo(tipo) {
        if (tipo === "SIN_AGUA" || tipo === "SESION_CANCELADA") {
            return {
                icono: "text-red-600 bg-red-100",
                etiqueta: "Crítica"
            };
        }

        if (tipo === "NIVEL_BAJO" || tipo === "MANTENIMIENTO") {
            return {
                icono: "text-yellow-700 bg-yellow-100",
                etiqueta: "Advertencia"
            };
        }

        return {
            icono: "text-blue-600 bg-blue-100",
            etiqueta: "Información"
        };
    }

    return (
        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100">
            <HeaderAdmin />
            <SideMenuAdmin open={menuOpen} onClose={() => setMenuOpen(false)} />

            <main className="px-5 py-6 pb-28">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-wide text-green-700">Sistema</p>
                            <h1 className="mt-1 text-3xl font-bold text-gray-800">Historial de alertas</h1>
                            <p className="mt-2 text-gray-600">Consulta los eventos importantes del dispensador.</p>
                        </div>
                        <button
                            type="button"
                            title="Actualizar alertas"
                            onClick={cargarNotificaciones}
                            className="rounded-full bg-white p-3 text-green-700 shadow-md hover:bg-green-50"
                        >
                            <RefreshCw size={20} />
                        </button>
                    </div>

                    <AlertasEnVivo />

                    <h2 className="mb-3 text-lg font-bold text-gray-800">Historial</h2>

                    <div className="mb-5 grid grid-cols-2 gap-4">
                        <div className="rounded-2xl bg-white p-5 shadow-md">
                            <p className="text-sm text-gray-500">Alertas registradas</p>
                            <p className="mt-1 text-3xl font-bold text-gray-800">{notificaciones.length}</p>
                        </div>
                        <div className="rounded-2xl bg-white p-5 shadow-md">
                            <p className="text-sm text-gray-500">Pendientes de revisar</p>
                            <p className="mt-1 text-3xl font-bold text-red-600">{pendientes}</p>
                        </div>
                    </div>

                    {cargando ? (
                        <div className="rounded-2xl bg-white p-10 text-center text-gray-500 shadow-md">Cargando alertas...</div>
                    ) : error ? (
                        <div className="rounded-2xl bg-white p-10 text-center text-red-600 shadow-md">{error}</div>
                    ) : notificaciones.length === 0 ? (
                        <div className="rounded-2xl bg-white p-10 text-center shadow-md">
                            <Bell size={42} className="mx-auto text-gray-400" />
                            <p className="mt-4 font-semibold text-gray-700">No hay alertas registradas</p>
                            <p className="mt-1 text-sm text-gray-500">Los cambios importantes del sistema aparecerán aquí.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {notificaciones.map((notificacion) => {
                                const estilo = estiloPorTipo(notificacion.tipo);
                                return (
                                    <article
                                        key={notificacion.id}
                                        className={`rounded-2xl border bg-white p-4 shadow-sm ${notificacion.leida ? "border-gray-100" : "border-red-200"}`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className={`rounded-full p-3 ${estilo.icono}`}>
                                                {notificacion.tipo === "SIN_AGUA" || notificacion.tipo === "SESION_CANCELADA" ? <AlertTriangle size={22} /> : <Bell size={22} />}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h2 className="font-semibold text-gray-800">{notificacion.mensaje}</h2>
                                                    {!notificacion.leida && <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700">Nueva</span>}
                                                </div>
                                                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                                                    <span>{estilo.etiqueta}</span>
                                                    <span>{new Date(notificacion.fecha).toLocaleString()}</span>
                                                </div>
                                            </div>
                                            {!notificacion.leida && (
                                                <button
                                                    type="button"
                                                    title="Marcar como leída"
                                                    onClick={() => marcarComoLeida(notificacion.id)}
                                                    className="rounded-full p-2 text-green-700 hover:bg-green-100"
                                                >
                                                    <Check size={20} />
                                                </button>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>

            <BottomNavAdmin onMenuClick={() => setMenuOpen(true)} />
        </div>
    );
}

export default Alertas;
