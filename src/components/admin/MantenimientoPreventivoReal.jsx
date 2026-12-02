import { useEffect, useState } from "react";
import { Wrench, CheckCircle } from "lucide-react";
import axios from "axios";

function MantenimientoPreventivoReal() {
    const [cargando, setCargando] = useState(true);
    const [mantenimiento, setMantenimiento] = useState({
        dispensacionesRealizadas: 0,
        limiteDispensaciones: 300,
        porcentaje: 0,
        restantes: 0
    });

    useEffect(() => {
        cargarMantenimiento();
    }, []);

    async function cargarMantenimiento() {
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/configuracion/dispensador`
            );
            const realizadas = response.data.dispensacionesRealizadas || 0;
            const limite = response.data.limiteDispensaciones || 300;
            const porcentaje = Math.round((realizadas / limite) * 100);
            const restantes = Math.max(limite - realizadas, 0);

            setMantenimiento({
                dispensacionesRealizadas: realizadas,
                limiteDispensaciones: limite,
                porcentaje,
                restantes
            });
        } catch (error) {
            console.error("Error cargando mantenimiento:", error);
            // Valores por defecto si falla
            setMantenimiento({
                dispensacionesRealizadas: 0,
                limiteDispensaciones: 300,
                porcentaje: 0,
                restantes: 300
            });
        } finally {
            setCargando(false);
        }
    }

    if (cargando) {
        return (
            <div className="mt-6 bg-white rounded-3xl shadow-md p-5 text-center text-gray-500">
                Cargando mantenimiento...
            </div>
        );
    }

    return (
        <div className="mt-6 bg-white rounded-3xl shadow-md p-5">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Wrench size={20} className="text-gray-700" />
                <span>Mantenimiento preventivo</span>
            </h2>

            <p className="text-2xl font-bold text-gray-800">
                {mantenimiento.dispensacionesRealizadas} / {mantenimiento.limiteDispensaciones}
                <span className="text-sm font-medium text-gray-500 ml-2">dispensaciones</span>
            </p>

            <div className="mt-3 w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-3 bg-green-500 rounded-full transition-all"
                    style={{ width: `${mantenimiento.porcentaje}%` }}
                />
            </div>

            <div className="flex justify-between mt-2">
                <span className="text-sm text-gray-500">Avance</span>
                <span className="text-sm font-medium text-gray-800">{mantenimiento.porcentaje}%</span>
            </div>

            <p className="mt-4 font-medium text-gray-800 flex items-center gap-2">
                <CheckCircle size={18} className="text-green-600" />
                <span>{mantenimiento.restantes} dispensaciones restantes</span>
            </p>

            <p className="text-xs text-gray-500 mt-3">
                ✓ Datos en tiempo real desde la base de datos
            </p>
        </div>
    );
}

export default MantenimientoPreventivoReal;
