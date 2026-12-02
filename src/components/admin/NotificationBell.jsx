import { useEffect, useState } from "react";
import { Bell, Check, X } from "lucide-react";
import adminService from "../../services/adminService";

function NotificationBell() {
    const [abierta, setAbierta] = useState(false);
    const [notificaciones, setNotificaciones] = useState([]);
    const [pendientes, setPendientes] = useState(0);

    async function cargarNotificaciones() {
        try {
            const response = await adminService.notifications();
            setNotificaciones(response.data.notificaciones || []);
            setPendientes(response.data.pendientes || 0);
        } catch (error) {
            console.error("No se pudieron cargar las notificaciones", error);
        }
    }

    useEffect(() => {
        cargarNotificaciones();
        const intervalo = setInterval(cargarNotificaciones, 10000);
        return () => clearInterval(intervalo);
    }, []);

    async function marcarComoLeida(id) {
        try {
            await adminService.markNotificationRead(id);
            await cargarNotificaciones();
        } catch (error) {
            console.error("No se pudo marcar la notificación", error);
        }
    }

    return (
        <div className="fixed top-5 right-5 z-30">
            <button
                type="button"
                title="Notificaciones"
                onClick={() => setAbierta(!abierta)}
                className="relative rounded-full bg-white p-3 text-gray-700 shadow-lg hover:text-green-700"
            >
                <Bell size={22} />
                {pendientes > 0 && (
                    <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-red-600 px-1 text-center text-xs font-bold text-white">
                        {pendientes > 99 ? "99+" : pendientes}
                    </span>
                )}
            </button>

            {abierta && (
                <div className="absolute right-0 mt-3 w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-white p-4 shadow-xl">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="font-bold text-gray-800">Notificaciones</h2>
                        <button type="button" title="Cerrar" onClick={() => setAbierta(false)} className="text-gray-500 hover:text-gray-800">
                            <X size={18} />
                        </button>
                    </div>

                    {notificaciones.length === 0 ? (
                        <p className="py-5 text-center text-sm text-gray-500">No hay notificaciones.</p>
                    ) : (
                        <div className="max-h-96 space-y-2 overflow-y-auto">
                            {notificaciones.map((notificacion) => (
                                <div key={notificacion.id} className={`rounded-xl border p-3 ${notificacion.leida ? "border-gray-100 bg-gray-50" : "border-red-100 bg-red-50"}`}>
                                    <p className="text-sm text-gray-800">{notificacion.mensaje}</p>
                                    <div className="mt-2 flex items-center justify-between gap-2">
                                        <span className="text-xs text-gray-500">{new Date(notificacion.fecha).toLocaleString()}</span>
                                        {!notificacion.leida && (
                                            <button type="button" title="Marcar como leída" onClick={() => marcarComoLeida(notificacion.id)} className="text-green-700 hover:text-green-900">
                                                <Check size={18} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default NotificationBell;
