import { useState, useEffect } from "react";
import { Settings, Minus, Plus, Droplets } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

function ConfiguracionDispensadorReal() {
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [config, setConfig] = useState({
        nivelMinimo: 10,
        limiteDispensaciones: 300,
        dispensacionesRealizadas: 0
    });

    useEffect(() => {
        cargarConfiguracion();
    }, []);

    async function cargarConfiguracion() {
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/configuracion/dispensador`
            );
            setConfig({
                nivelMinimo: response.data.nivelMinimo || 10,
                limiteDispensaciones: response.data.limiteDispensaciones || 300,
                dispensacionesRealizadas: response.data.dispensacionesRealizadas || 0
            });
        } catch (error) {
            console.error("Error cargando configuración:", error);
            // Si el endpoint no existe, usar valores por defecto
            toast.info("Usando valores de configuración por defecto");
        } finally {
            setCargando(false);
        }
    }

    async function guardarConfiguracion() {
        setGuardando(true);
        try {
            await axios.put(
                `${import.meta.env.VITE_API_URL}/api/configuracion/dispensador`,
                {
                    nivelMinimo: config.nivelMinimo,
                    limiteDispensaciones: config.limiteDispensaciones
                }
            );
            toast.success("Configuración guardada correctamente");
        } catch (error) {
            console.error("Error guardando configuración:", error);
            toast.error("No se pudo guardar la configuración");
        } finally {
            setGuardando(false);
        }
    }

    const restantes = Math.max(config.limiteDispensaciones - config.dispensacionesRealizadas, 0);

    if (cargando) {
        return <div className="text-center text-gray-500">Cargando configuración...</div>;
    }

    return (
        <div className="mt-6 bg-white rounded-3xl shadow-md p-5">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Settings size={20} className="text-gray-700" />
                <span>Configuración del dispensador</span>
            </h2>

            <div className="space-y-4">
                {/* Dispensaciones para mantenimiento */}
                <div>
                    <label className="font-semibold">Dispensaciones para mantenimiento</label>
                    <div className="flex items-center gap-3 mt-2">
                        <button
                            type="button"
                            disabled={guardando}
                            onClick={() =>
                                setConfig((c) => ({
                                    ...c,
                                    limiteDispensaciones: Math.max(c.limiteDispensaciones - 10, 10)
                                }))
                            }
                            className="p-3 rounded-xl bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                        >
                            <Minus size={18} />
                        </button>

                        <div className="flex-1 text-center">
                            <p className="text-2xl font-bold text-gray-800">{config.limiteDispensaciones}</p>
                            <span className="text-sm text-gray-500">dispensaciones</span>
                        </div>

                        <button
                            type="button"
                            disabled={guardando}
                            onClick={() =>
                                setConfig((c) => ({
                                    ...c,
                                    limiteDispensaciones: c.limiteDispensaciones + 10
                                }))
                            }
                            className="p-3 rounded-xl bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
                        >
                            <Plus size={18} />
                        </button>
                    </div>
                </div>

                {/* Dispensaciones realizadas (REAL) */}
                <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Dispensaciones realizadas (REAL)</span>
                    <span className="text-sm font-medium text-gray-800">{config.dispensacionesRealizadas}</span>
                </div>

                {/* Dispensaciones restantes (REAL) */}
                <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Dispensaciones restantes</span>
                    <span className="text-sm font-medium text-gray-800">{restantes}</span>
                </div>

                {/* Nivel mínimo de agua */}
                <div className="border-t pt-4">
                    <label className="font-semibold flex items-center gap-2">
                        <Droplets size={18} className="text-blue-600" />
                        <span>Nivel mínimo de agua</span>
                    </label>

                    <div className="flex items-center gap-3 mt-3">
                        <input
                            type="range"
                            min={1}
                            max={50}
                            value={config.nivelMinimo}
                            onChange={(e) =>
                                setConfig((c) => ({ ...c, nivelMinimo: Number(e.target.value) }))
                            }
                            className="flex-1 accent-green-600"
                        />
                        <span className="text-2xl font-bold text-gray-800 w-16 text-right">
                            {config.nivelMinimo}%
                        </span>
                    </div>

                    <span className="text-sm text-gray-500 block mt-2">
                        Cuando el nivel del tanque sea igual o menor a este porcentaje, el
                        dispensador se considerará en nivel bajo.
                    </span>
                </div>

                {/* Botón guardar */}
                <button
                    type="button"
                    disabled={guardando}
                    onClick={guardarConfiguracion}
                    className="mt-4 w-full py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 disabled:opacity-50"
                >
                    {guardando ? "Guardando..." : "Guardar Configuración"}
                </button>
            </div>
        </div>
    );
}

export default ConfiguracionDispensadorReal;
