import { useState } from "react";
import { Filter, Search, ChevronDown } from "lucide-react";

const estados = ["Todos", "COMPLETADA", "CANCELADA", "FALLIDA", "INTERRUMPIDA", "ERROR"];

const inputClase = "w-full border border-gray-300 rounded-xl p-3 mt-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-500";

function HistorialFiltros({ filtros, onChange, onAplicar, onLimpiar }) {

    const [abierto, setAbierto] = useState(true);

    const cambiar = (campo) => (e) => onChange({ ...filtros, [campo]: e.target.value });

    return (
        <div className="bg-white rounded-3xl shadow-md p-5 mb-6">

            <button
                type="button"
                onClick={() => setAbierto(!abierto)}
                className={`w-full flex items-center justify-between ${abierto ? "mb-4" : ""}`}
            >

                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <Filter size={20} className="text-gray-700" />
                    <span>Filtros de búsqueda</span>
                </h2>

                <ChevronDown size={20} className={`text-gray-500 transition ${abierto ? "rotate-180" : ""}`} />

            </button>

            {abierto && (
            <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                    <label className="font-semibold">Fecha inicial</label>
                    <input type="date" value={filtros.fechaInicial} onChange={cambiar("fechaInicial")} className={inputClase} />
                </div>

                <div>
                    <label className="font-semibold">Fecha final</label>
                    <input type="date" value={filtros.fechaFinal} onChange={cambiar("fechaFinal")} className={inputClase} />
                </div>

                <div>
                    <label className="font-semibold">Usuario</label>
                    <input type="text" placeholder="Nombre del usuario" value={filtros.usuario} onChange={cambiar("usuario")} className={inputClase} />
                </div>

                <div>
                    <label className="font-semibold">Matrícula</label>
                    <input
                        type="text"
                        inputMode="numeric"
                        placeholder="Matrícula"
                        maxLength={9}
                        value={filtros.matricula}
                        onChange={(e) => onChange({ ...filtros, matricula: e.target.value.replace(/\D/g, "") })}
                        className={inputClase}
                    />
                </div>

                <div className="sm:col-span-2">
                    <label className="font-semibold">Estado de sesión</label>
                    <select value={filtros.estado} onChange={cambiar("estado")} className={inputClase}>
                        {estados.map((estado) => (
                            <option key={estado} value={estado}>{estado}</option>
                        ))}
                    </select>
                </div>

            </div>

            <div className="flex justify-end gap-3 mt-6">

                <button
                    type="button"
                    onClick={onLimpiar}
                    className="px-5 py-2 rounded-xl bg-gray-200"
                >
                    Limpiar filtros
                </button>

                <button
                    type="button"
                    onClick={onAplicar}
                    className="px-5 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 flex items-center gap-2"
                >
                    <Search size={18} />
                    Aplicar filtros
                </button>

            </div>
            </>
            )}

        </div>
    );
}

export default HistorialFiltros;
