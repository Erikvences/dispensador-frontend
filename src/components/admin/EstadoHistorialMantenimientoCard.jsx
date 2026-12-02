import { CheckCircle, ClipboardList, Wrench } from "lucide-react";

// Datos demostrativos V2: no provienen de la base de datos.
const mantenimientosEjemplo = [
    {
        tipo: "Mantenimiento preventivo",
        fecha: "15/09/2026",
        componente: "Bomba de agua",
        responsable: "Administrador"
    },
    {
        tipo: "Mantenimiento preventivo",
        fecha: "20/07/2026",
        componente: "Sensor de flujo",
        responsable: "Administrador"
    }
];

function EstadoHistorialMantenimientoCard() {
    return (
        <>

            <div className="mt-6 bg-white rounded-3xl shadow-md p-5">

                <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <ClipboardList size={20} className="text-gray-700" />
                    <span>Estado del mantenimiento</span>
                </h2>

                <p className="flex items-center gap-2 font-semibold text-green-600">
                    <CheckCircle size={18} />
                    <span>En operación</span>
                </p>

                <span className="text-sm text-gray-500 block mt-2">

                    El dispensador se encuentra dentro del límite configurado para mantenimiento preventivo.

                </span>

            </div>

            <div className="mt-6 bg-white rounded-3xl shadow-md p-5">

                <h2 className="text-lg font-bold text-gray-800 mb-4">

                    Últimos mantenimientos

                </h2>

                <div className="space-y-4">

                    {mantenimientosEjemplo.map((m) => (

                        <div key={m.fecha + m.componente} className="flex items-start">

                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3 shrink-0">

                                <Wrench size={18} className="text-green-700" />

                            </div>

                            <div className="min-w-0">

                                <p className="font-medium">{m.tipo}</p>

                                <span className="text-sm text-gray-500 block">Fecha: {m.fecha}</span>

                                <span className="text-sm text-gray-500 block">Componente: {m.componente}</span>

                                <span className="text-sm text-gray-500 block">Responsable: {m.responsable}</span>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </>
    );
}

export default EstadoHistorialMantenimientoCard;
