import { useEffect, useState } from "react";
import { CheckCircle, ClipboardList, Wrench } from "lucide-react";
import axios from "axios";

function EstadoHistorialMantenimientoReal() {
    const [cargando, setCargando] = useState(true);
    const [estado, setEstado] = useState("En operación");
    const [mantenimientos, setMantenimientos] = useState([]);

    useEffect(() => {
        cargarDatos();
    }, []);

    async function cargarDatos() {
        try {
            // Cargar estado del dispensador
            const dispensadorResp = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/dispensador`
            );
            const dispensadorEstado = dispensadorResp.data.estado || "NORMAL";
            setEstado(
                dispensadorEstado === "MANTENIMIENTO"
                    ? "En mantenimiento"
                    : "En operación"
            );

            // Cargar historial de mantenimientos
            const historialResp = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/mantenimientos`
            );
            const mantenimientosData = historialResp.data || [];
            setMantenimientos(mantenimientosData);
        } catch (error) {
            console.error("Error cargando datos de mantenimiento:", error);
            setMantenimientos([]);
        } finally {
            setCargando(false);
        }
    }

    if (cargando) {
        return (
            <div className="mt-6 bg-white rounded-3xl shadow-md p-5 text-center text-gray-500">
                Cargando historial de mantenimiento...
            </div>
        );
    }

    return (
        <>
            {/* Estado del mantenimiento */}
            <div className="mt-6 bg-white rounded-3xl shadow-md p-5">
                <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <ClipboardList size={20} className="text-gray-700" />
                    <span>Estado del mantenimiento</span>
                </h2>

                <p className="flex items-center gap-2 font-semibold text-green-600">
                    <CheckCircle size={18} />
                    <span>{estado}</span>
                </p>

                <span className="text-sm text-gray-500 block mt-2">
                    El dispensador se encuentra dentro del límite configurado para mantenimiento
                    preventivo.
                </span>
            </div>

            {/* Últimos mantenimientos */}
            <div className="mt-6 bg-white rounded-3xl shadow-md p-5">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Últimos mantenimientos</h2>

                {mantenimientos.length === 0 ? (
                    <div className="text-center py-8">
                        <Wrench size={32} className="mx-auto text-gray-300 mb-2" />
                        <p className="text-gray-500">No hay mantenimientos registrados</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {mantenimientos.map((mantenimiento, idx) => (
                            <div key={idx} className="flex items-start">
                                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3 shrink-0">
                                    <Wrench size={18} className="text-green-700" />
                                </div>
                                <div className="min-w-0">
                                    <p className="font-medium">
                                        {mantenimiento.tipo || "Mantenimiento preventivo"}
                                    </p>
                                    <span className="text-sm text-gray-500 block">
                                        Fecha:{" "}
                                        {new Date(mantenimiento.fecha).toLocaleDateString("es-ES")}
                                    </span>
                                    {mantenimiento.componente && (
                                        <span className="text-sm text-gray-500 block">
                                            Componente: {mantenimiento.componente}
                                        </span>
                                    )}
                                    {mantenimiento.responsable && (
                                        <span className="text-sm text-gray-500 block">
                                            Responsable: {mantenimiento.responsable}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <p className="text-xs text-gray-500 mt-4">
                    ✓ Datos en tiempo real desde la base de datos
                </p>
            </div>
        </>
    );
}

export default EstadoHistorialMantenimientoReal;
