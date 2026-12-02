import { CircleCheck, CircleX, TriangleAlert, Ban } from "lucide-react";

const estados = [
    { clave: "completadas", nombre: "Completadas", icono: CircleCheck, color: "text-green-600", barra: "bg-green-500" },
    { clave: "canceladas", nombre: "Canceladas", icono: Ban, color: "text-yellow-600", barra: "bg-yellow-400" },
    { clave: "interrumpidas", nombre: "Interrumpidas", icono: TriangleAlert, color: "text-orange-500", barra: "bg-orange-500" },
    { clave: "fallidas", nombre: "Fallidas", icono: CircleX, color: "text-red-600", barra: "bg-red-500" }
];

function ReporteEstados({ datos = {} }) {

    const total = estados.reduce(
    (suma, e) => suma + (Number(datos[e.clave]) || 0),
    0
);  

    return (
        <div className="bg-white rounded-3xl shadow-md p-5 mb-6">

            <h2 className="text-lg font-bold text-gray-800 mb-4">

                Estado de las dispensaciones

            </h2>

            <div className="space-y-4">

                {estados.map((estado) => {

                    const Icono = estado.icono;
                    const cantidad = Number(datos[estado.clave]) || 0;
                    const porcentaje = total ? Math.round((cantidad / total) * 100) : 0;

                    return (
                        <div key={estado.clave}>

                            <div className="flex items-center justify-between">

                                <span className="flex items-center gap-2 font-medium">
                                    <Icono size={18} className={estado.color} />
                                    {estado.nombre}
                                </span>

                                <span className="text-sm text-gray-600">

                                    <span className="font-bold text-gray-800">{cantidad}</span> · {porcentaje}%

                                </span>

                            </div>

                            <div className="mt-2 w-full h-2 bg-gray-200 rounded-full overflow-hidden">

                                <div className={`h-2 rounded-full ${estado.barra}`} style={{ width: `${porcentaje}%` }} />

                            </div>

                        </div>
                    );

                })}

            </div>

        </div>
    );
}

export default ReporteEstados;
