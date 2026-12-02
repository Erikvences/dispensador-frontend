import { Sparkles, CheckCircle, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";

function PrediccionConsumoCard() {
    const [prediccion, setPrediccion] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        const obtenerPrediccion = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${API_URL}/api/dashboard/prediccion-consumo`);
                if (!response.ok) {
                    throw new Error("Error al obtener predicción");
                }
                const data = await response.json();
                setPrediccion(data);
                setError(null);
            } catch (err) {
                console.error("Error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        obtenerPrediccion();
        // Refresco cada 30 segundos
        const interval = setInterval(obtenerPrediccion, 30000);

        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="mt-6 bg-white rounded-3xl shadow-md p-5">
                <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Sparkles size={20} className="text-gray-700" />
                    <span>Predicción de consumo</span>
                </h2>
                <p className="text-gray-500">Cargando...</p>
            </div>
        );
    }

    if (error || !prediccion) {
        return (
            <div className="mt-6 bg-white rounded-3xl shadow-md p-5">
                <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Sparkles size={20} className="text-gray-700" />
                    <span>Predicción de consumo</span>
                </h2>
                <p className="text-red-500">Error: {error || "No se pudo cargar la predicción"}</p>
            </div>
        );
    }

    const getEstadoColor = (estado) => {
        switch (estado) {
            case "Óptimo":
                return "text-green-600";
            case "Normal":
                return "text-blue-600";
            case "Bajo":
                return "text-yellow-600";
            case "Crítico":
                return "text-red-600";
            default:
                return "text-gray-600";
        }
    };

    const getEstadoIcon = (estado) => {
        if (estado === "Crítico") {
            return <AlertCircle size={18} className={getEstadoColor(estado)} />;
        }
        return <CheckCircle size={18} className={getEstadoColor(estado)} />;
    };

    return (
        <div className="mt-6 bg-white rounded-3xl shadow-md p-5">

            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Sparkles size={20} className="text-gray-700" />
                <span>Predicción de consumo</span>
            </h2>

            <div className="space-y-4">

                <div>

                    <span className="text-sm text-gray-500">

                        Consumo promedio

                    </span>

                    <p className="text-2xl font-bold text-gray-800">

                        {prediccion.consumoPromedioDia} L / día

                    </p>

                </div>

                <div>

                    <span className="text-sm text-gray-500">

                        Agua disponible

                    </span>

                    <p className="text-2xl font-bold text-gray-800">

                        {prediccion.aguaDisponible} L

                    </p>

                </div>

                <div>

                    <span className="text-sm text-gray-500">

                        Disponibilidad estimada

                    </span>

                    <p className="text-2xl font-bold text-gray-800">

                        {prediccion.diasDisponibilidad} días

                    </p>

                </div>

            </div>

            <p className={`mt-4 font-medium text-gray-800 flex items-center gap-2 ${getEstadoColor(prediccion.estado)}`}>
                {getEstadoIcon(prediccion.estado)}
                <span>{prediccion.estado}</span>
            </p>

            <span className="text-sm text-gray-500">

                {prediccion.estado === "Crítico" 
                    ? "⚠️ Estado crítico, recarga urgente recomendada"
                    : prediccion.estado === "Bajo"
                    ? "⚠️ Nivel bajo, considera una recarga pronto"
                    : "Se estima que el agua disponible será suficiente para los próximos días."}

            </span>

        </div>
    );
}

export default PrediccionConsumoCard;
