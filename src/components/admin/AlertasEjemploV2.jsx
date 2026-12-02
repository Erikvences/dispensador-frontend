import { useState } from "react";
import { AlertTriangle, Check, CheckCircle, Droplets, Lock, Wrench, Sparkles } from "lucide-react";

// Datos demostrativos V2: no provienen del backend ni de la base de datos.
const estilos = {
    critica: { icono: "text-red-600 bg-red-100", etiqueta: "Crítica", badge: "bg-red-100 text-red-700", borde: "border-red-200" },
    advertencia: { icono: "text-yellow-700 bg-yellow-100", etiqueta: "Advertencia", badge: "bg-yellow-100 text-yellow-700", borde: "border-yellow-200" },
    informativa: { icono: "text-green-700 bg-green-100", etiqueta: "Informativa", badge: "bg-green-100 text-green-700", borde: "border-green-200" }
};

const alertasEjemploV2 = [
    {
        id: "v2-bloqueo",
        nivel: "critica",
        icono: <Lock size={22} />,
        titulo: "Usuario bloqueado",
        principal: "Ana Hernández Martínez",
        datos: ["Estado: Bloqueado", "Bloqueado desde: 26/10/2026", "Bloqueado hasta: 02/11/2026"],
        descripcion: "El usuario se encuentra temporalmente bloqueado.",
        referencia: "26/10/2026"
    },
    {
        id: "v2-nivel",
        nivel: "advertencia",
        icono: <Droplets size={22} />,
        titulo: "Nivel de agua bajo",
        principal: "2.51 L / 30 L",
        datos: ["Nivel mínimo configurado: 10%"],
        descripcion: "El nivel actual del tanque se encuentra por debajo del nivel mínimo configurado.",
        referencia: "Tanque"
    },
    {
        id: "v2-mantenimiento",
        nivel: "advertencia",
        icono: <Wrench size={22} />,
        titulo: "Mantenimiento preventivo próximo",
        principal: "87 / 300 dispensaciones",
        datos: ["213 dispensaciones restantes"],
        descripcion: "El dispensador se encuentra dentro del límite configurado, pero se aproxima al mantenimiento preventivo.",
        referencia: "Mantenimiento"
    },
    {
        id: "v2-incidencias",
        nivel: "advertencia",
        icono: <AlertTriangle size={22} />,
        titulo: "Usuario con incidencias",
        principal: "Luis Pérez García",
        datos: ["2 incidencias registradas", "Estado: Activo"],
        descripcion: "El usuario ha acumulado 2 incidencias y requiere seguimiento.",
        referencia: "Usuarios"
    },
    {
        id: "v2-prediccion",
        nivel: "informativa",
        icono: <Sparkles size={22} />,
        titulo: "Predicción de consumo",
        principal: "Disponibilidad estimada: 2.5 días",
        datos: ["Consumo promedio: 8.4 L / día", "Agua disponible: 21.6 L", "Estado: Suficiente"],
        descripcion: "Se estima que el agua disponible será suficiente para los próximos días.",
        referencia: "Predicción"
    }
];

function AlertasEjemploV2() {

    const [leidas, setLeidas] = useState([]);

    const pendientes = alertasEjemploV2.filter((a) => !leidas.includes(a.id)).length;

    return (
        <section className="mb-8">

            <div className="mb-3 flex items-center justify-between">

                <h2 className="text-lg font-bold text-gray-800">Alertas del sistema</h2>

                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">

                    {pendientes} pendientes

                </span>

            </div>

            <div className="space-y-4">

                {alertasEjemploV2.map((alerta) => {

                    const estilo = estilos[alerta.nivel];
                    const leida = leidas.includes(alerta.id);

                    return (
                        <article
                            key={alerta.id}
                            className={`bg-white rounded-3xl shadow-md p-5 border ${leida ? "border-gray-100" : estilo.borde}`}
                        >

                            <div className="flex items-start gap-4">

                                <div className={`rounded-full p-3 shrink-0 ${estilo.icono}`}>

                                    {alerta.icono}

                                </div>

                                <div className="min-w-0 flex-1">

                                    <div className="flex flex-wrap items-center gap-2">

                                        <h3 className="font-semibold text-gray-800">{alerta.titulo}</h3>

                                        <span className={`rounded-full px-2 py-1 text-xs font-semibold ${estilo.badge}`}>

                                            {estilo.etiqueta}

                                        </span>

                                        {!leida && (
                                            <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700">Nueva</span>
                                        )}

                                    </div>

                                    <p className="mt-2 text-2xl font-bold text-gray-800 break-words">{alerta.principal}</p>

                                    <div className="mt-2 space-y-1">

                                        {alerta.datos.map((dato) => (
                                            <span key={dato} className="text-sm text-gray-500 block">{dato}</span>
                                        ))}

                                    </div>

                                    <p className="mt-3 text-sm text-gray-600">{alerta.descripcion}</p>

                                    <span className="mt-2 text-xs text-gray-400 block">{alerta.referencia}</span>

                                </div>

                                {leida ? (
                                    <CheckCircle size={20} className="text-green-600 shrink-0" />
                                ) : (
                                    <button
                                        type="button"
                                        title="Marcar como leída"
                                        onClick={() => setLeidas((prev) => [...prev, alerta.id])}
                                        className="rounded-full p-2 text-green-700 hover:bg-green-100 shrink-0"
                                    >
                                        <Check size={20} />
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

export default AlertasEjemploV2;
