import { useState, useEffect } from "react";
import { Check, Droplets, Lock, Wrench } from "lucide-react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const estilos = {
    critica: { icono: "text-red-600 bg-red-100", etiqueta: "Crítica", badge: "bg-red-100 text-red-700", borde: "border-red-200" },
    advertencia: { icono: "text-yellow-700 bg-yellow-100", etiqueta: "Advertencia", badge: "bg-yellow-100 text-yellow-700", borde: "border-yellow-200" },
    informativa: { icono: "text-green-700 bg-green-100", etiqueta: "Informativa", badge: "bg-green-100 text-green-700", borde: "border-green-200" }
};

function AlertasEnVivo() {
    const [alertas, setAlertas] = useState([]);
    const [leidas, setLeidas] = useState([]);
    const [cargando, setCargando] = useState(true);

    async function cargarAlertas() {
        try {
            // 1. Obtener estado del dispensador
            const dispensadorResp = await axios.get(`${API}/api/dispensador`);
            const dispensador = dispensadorResp.data;

            // 2. Obtener notificaciones del sistema
            const notifResp = await axios.get(`${API}/api/notificaciones`);
            const notificaciones = notifResp.data.notificaciones || [];

            const nuevasAlertas = [];

            // 3. Generar alerta de NIVEL_BAJO
            if (dispensador.estado === "NIVEL_BAJO") {
                const porcentaje = (dispensador.volumenActual / dispensador.capacidadLitros * 100).toFixed(1);
                nuevasAlertas.push({
                    id: "nivel-bajo",
                    nivel: "advertencia",
                    icono: <Droplets size={22} />,
                    titulo: "Nivel de agua bajo",
                    principal: `${dispensador.volumenActual.toFixed(2)} L / ${dispensador.capacidadLitros} L`,
                    datos: [`Porcentaje: ${porcentaje}%`],
                    descripcion: "El nivel actual del tanque se encuentra por debajo del nivel mínimo configurado.",
                    referencia: "Tanque"
                });
            }

            // 4. Generar alerta de SIN_AGUA
            if (dispensador.estado === "SIN_AGUA") {
                nuevasAlertas.push({
                    id: "sin-agua",
                    nivel: "critica",
                    icono: <Droplets size={22} />,
                    titulo: "Sin agua",
                    principal: "0 L / " + dispensador.capacidadLitros + " L",
                    datos: ["Nivel: 0%"],
                    descripcion: "El dispensador se quedó sin agua y requiere recarga inmediata.",
                    referencia: "Tanque"
                });
            }

            // 5. Generar alerta de MANTENIMIENTO
            if (dispensador.estado === "MANTENIMIENTO") {
                nuevasAlertas.push({
                    id: "mantenimiento",
                    nivel: "advertencia",
                    icono: <Wrench size={22} />,
                    titulo: "Mantenimiento preventivo",
                    principal: "Mantenimiento programado",
                    datos: ["Estado: Requerido"],
                    descripcion: "El dispensador requiere mantenimiento preventivo.",
                    referencia: "Mantenimiento"
                });
            }

            setAlertas(nuevasAlertas);
        } catch (error) {
            console.error("Error cargando alertas:", error);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarAlertas();
        const intervalo = setInterval(cargarAlertas, 30000); // Actualizar cada 30 segundos
        return () => clearInterval(intervalo);
    }, []);

    function marcarLeida(id) {
        setLeidas([...leidas, id]);
    }

    if (cargando) {
        return <div className="rounded-2xl bg-white p-6 text-center text-gray-500 shadow-md">Cargando alertas...</div>;
    }

    if (alertas.length === 0) {
        return <div className="rounded-2xl bg-white p-6 text-center text-gray-500 shadow-md">No hay alertas activas.</div>;
    }

    const pendientes = alertas.filter(a => !leidas.includes(a.id)).length;

    return (
        <section className="mb-8">
            <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-800">Alertas en vivo</h2>
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                    {pendientes} pendientes
                </span>
            </div>

            <div className="space-y-4">
                {alertas.map((alerta) => {
                    const estilo = estilos[alerta.nivel];
                    const leida = leidas.includes(alerta.id);

                    return (
                        <article
                            key={alerta.id}
                            className={`bg-white rounded-3xl shadow-md p-5 border ${leida ? "border-gray-100" : estilo.borde}`}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`rounded-full p-3 shrink-0 ${estilo.icono}`}>{alerta.icono}</div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-semibold text-gray-800">{alerta.titulo}</h3>
                                        {!leida && <span className="bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded-full">Nueva</span>}
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${estilo.badge}`}>{estilo.etiqueta}</span>
                                    </div>
                                    <p className="mt-2 font-semibold text-gray-700 text-sm">{alerta.principal}</p>
                                    {alerta.datos.length > 0 && (
                                        <ul className="mt-1 space-y-0.5">
                                            {alerta.datos.map((dato, idx) => (
                                                <li key={idx} className="text-xs text-gray-600">{dato}</li>
                                            ))}
                                        </ul>
                                    )}
                                    <p className="mt-2 text-xs text-gray-600">{alerta.descripcion}</p>
                                </div>
                                {!leida && (
                                    <button
                                        type="button"
                                        title="Marcar como leída"
                                        onClick={() => marcarLeida(alerta.id)}
                                        className="rounded-full p-2 text-green-700 hover:bg-green-100 shrink-0"
                                    >
                                        <Check size={18} />
                                    </button>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

export default AlertasEnVivo;
