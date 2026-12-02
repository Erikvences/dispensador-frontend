import { ChevronLeft, ChevronRight } from "lucide-react";

function HistorialPaginacion({ pagina, totalPaginas, onCambiar }) {

    if (totalPaginas <= 1) return null;

    const inicio = Math.max(1, Math.min(pagina - 1, totalPaginas - 2));
    const fin = Math.min(totalPaginas, inicio + 2);
    const numeros = [];

    for (let i = inicio; i <= fin; i++) numeros.push(i);

    return (
        <div className="flex items-center justify-center gap-2 mt-2 mb-6">

            <button
                type="button"
                disabled={pagina === 1}
                onClick={() => onCambiar(pagina - 1)}
                className="flex items-center px-3 py-2 rounded-xl bg-white shadow-md text-sm disabled:opacity-40"
            >
                <ChevronLeft size={16} />
                Anterior
            </button>

            {numeros.map((n) => (
                <button
                    key={n}
                    type="button"
                    onClick={() => onCambiar(n)}
                    className={`w-9 h-9 rounded-xl text-sm font-semibold shadow-md ${n === pagina ? "bg-green-600 text-white" : "bg-white text-gray-700"}`}
                >
                    {n}
                </button>
            ))}

            <button
                type="button"
                disabled={pagina === totalPaginas}
                onClick={() => onCambiar(pagina + 1)}
                className="flex items-center px-3 py-2 rounded-xl bg-white shadow-md text-sm disabled:opacity-40"
            >
                Siguiente
                <ChevronRight size={16} />
            </button>

        </div>
    );
}

export default HistorialPaginacion;
