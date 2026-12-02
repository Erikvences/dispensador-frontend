import { CalendarRange } from "lucide-react";

const periodos = [
    { id: "HOY", nombre: "Hoy" },
    { id: "SEMANA", nombre: "Esta semana" },
    { id: "MES", nombre: "Este mes" },
    { id: "AÑO", nombre: "Este año" },
    { id: "PERSONALIZADO", nombre: "Personalizado" }
];

const inputClase = "w-full border border-gray-300 rounded-xl p-3 mt-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-500";

function ReporteFiltros({ periodo, onPeriodo, fechaInicial, fechaFinal, onFechaInicial, onFechaFinal }) {
    return (
        <div className="bg-white rounded-3xl shadow-md p-5 mb-6">

            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <CalendarRange size={20} className="text-gray-700" />
                <span>Periodo del reporte</span>
            </h2>

            <div className="flex flex-wrap gap-2">

                {periodos.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => onPeriodo(item.id)}
                        className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition ${periodo === item.id ? "bg-green-700 text-white" : "bg-white border"}`}
                    >
                        {item.nombre}
                    </button>
                ))}

            </div>

            {periodo === "PERSONALIZADO" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">

                    <div>
                        <label className="font-semibold">Fecha inicial</label>
                        <input type="date" value={fechaInicial} onChange={(e) => onFechaInicial(e.target.value)} className={inputClase} />
                    </div>

                    <div>
                        <label className="font-semibold">Fecha final</label>
                        <input type="date" value={fechaFinal} onChange={(e) => onFechaFinal(e.target.value)} className={inputClase} />
                    </div>

                </div>
            )}

        </div>
    );
}

export default ReporteFiltros;
