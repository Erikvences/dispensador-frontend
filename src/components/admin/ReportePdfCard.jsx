
import { FileText, LoaderCircle } from "lucide-react";

function ReportePdfCard({
    descripcion = "Genera un reporte con las estadísticas y los registros del periodo seleccionado.",
    onGenerar,
    cargando = false
}) {

    return (
        <div className="bg-white rounded-3xl shadow-md p-5 mb-6">

            <h2 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">

                <FileText size={20} className="text-gray-700" />

                <span>Reporte</span>

            </h2>

            <span className="text-sm text-gray-500 block mb-4">
                {descripcion}
            </span>

            <button
                type="button"
                onClick={onGenerar}
                disabled={cargando}
                className="w-full px-6 py-3 rounded-xl bg-green-600 text-white hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >

                {cargando ? (
                    <>
                        <LoaderCircle size={18} className="animate-spin" />
                        Preparando reporte...
                    </>
                ) : (
                    <>
                        <FileText size={18} />
                        Generar reporte PDF
                    </>
                )}

            </button>

            <p className="text-xs text-gray-400 text-center mt-3">
                Podrás imprimirlo o guardarlo como PDF.
            </p>

        </div>
    );
}

export default ReportePdfCard;
