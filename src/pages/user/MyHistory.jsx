
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    CalendarDays,
    CircleCheckBig,
    CircleX,
    Clock,
    Droplets,
    Hash,
    QrCode,
    TriangleAlert,
    Filter,
    X
} from "lucide-react";
import axios from "axios";
import historialService from "../../services/historialService";

const ESTADOS = {
    COMPLETADA: { clases: "bg-green-50 text-green-700", icono: CircleCheckBig },
    CANCELADA: { clases: "bg-yellow-50 text-yellow-700", icono: TriangleAlert },
    INTERRUMPIDA: { clases: "bg-orange-50 text-orange-600", icono: TriangleAlert },
    FALLIDA: { clases: "bg-red-50 text-red-600", icono: CircleX },
    ERROR: { clases: "bg-red-50 text-red-600", icono: CircleX }
};

const ESTADO_DEFECTO = {
    clases: "bg-gray-100 text-gray-600",
    icono: TriangleAlert
};

function formatearFecha(fecha) {
    const [anio, mes, dia] = String(fecha ?? "").slice(0, 10).split("-");
    return anio && mes && dia ? `${dia}/${mes}/${anio}` : "--";
}

function MyHistory() {

    const navigate = useNavigate();

    const clvUsuario = localStorage.getItem("clvUsuario");

    const [registros, setRegistros] = useState([]);
    const [dispensador, setDispensador] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(false);

    // Estados para consultar por periodo
    const [periodo, setPeriodo] = useState("dia");
    const [fechaSeleccionada, setFechaSeleccionada] = useState("");
    const [mesSeleccionado, setMesSeleccionado] = useState("");

    useEffect(() => {

        const cargar = async () => {

            try {

                const apiUrl = import.meta.env.VITE_API_URL;

                const [usuarioRes, historialRes, dispensadorRes] = await Promise.all([
                    axios.get(`${apiUrl}/api/usuarios/${clvUsuario}`),
                    historialService.listar(),
                    axios.get(`${apiUrl}/api/dispensador`).catch(() => null)
                ]);

                // Solo se conservan los registros del usuario autenticado
                const matricula = usuarioRes.data?.matriculausu;

                setRegistros(
                    (historialRes.data ?? []).filter(
                        (registro) =>
                            matricula &&
                            registro.matriculaUsuario === matricula
                    )
                );

                setDispensador(dispensadorRes?.data ?? null);

            } catch (err) {

                console.log(err);
                setError(true);

            } finally {

                setCargando(false);

            }

        };

        cargar();

    }, [clvUsuario]);

    // Filtrar registros de acuerdo con el periodo seleccionado
    const registrosFiltrados = registros.filter((registro) => {

        const fechaRegistro = String(registro.fecha ?? "").slice(0, 10);

        if (periodo === "dia" && fechaSeleccionada) {
            return fechaRegistro === fechaSeleccionada;
        }

        if (periodo === "mes" && mesSeleccionado) {
            return fechaRegistro.slice(0, 7) === mesSeleccionado;
        }

        return true;

    });

    // Calcular consumo del periodo seleccionado
    const litros = registrosFiltrados.reduce(
        (total, registro) =>
            total + (Number(registro.litrosReales) || 0),
        0
    );

    // Obtener la última dispensación del resultado filtrado
    const ultimoRegistro = [...registrosFiltrados].sort((a, b) => {

        const fechaA = `${a.fecha ?? ""} ${a.hora ?? ""}`;
        const fechaB = `${b.fecha ?? ""} ${b.hora ?? ""}`;

        return fechaB.localeCompare(fechaA);

    })[0];

    const resumen = [
        {
            titulo: "Litros consumidos",
            valor: `${litros.toFixed(2)} L`,
            icono: Droplets
        },
        {
            titulo: "Dispensaciones",
            valor: String(registrosFiltrados.length),
            icono: Hash
        },
        {
            titulo: "Última dispensación",
            valor: ultimoRegistro
                ? formatearFecha(ultimoRegistro.fecha)
                : "--",
            icono: CalendarDays
        }
    ];

    // Limpiar filtros
    const limpiarFiltros = () => {
        setFechaSeleccionada("");
        setMesSeleccionado("");
    };

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-white pb-10">

            <div className="max-w-2xl mx-auto px-5 pt-6 space-y-5">

                {/* Encabezado */}
                <header className="flex items-start gap-3">

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="mt-1 p-2 rounded-2xl bg-white shadow-sm border border-green-100 text-green-700 hover:bg-green-50 transition"
                        aria-label="Volver"
                    >
                        <ArrowLeft size={22} />
                    </button>

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Mi historial
                        </h1>

                        <p className="text-sm text-slate-500 mt-1">
                            Consulta tus dispensaciones de agua.
                        </p>
                    </div>

                </header>

               
                {/* Filtros de consulta */}
                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-5">

                    <div className="flex items-center gap-2 mb-4">

                        <Filter size={20} className="text-green-700" />

                        <h2 className="text-lg font-semibold text-slate-800">
                            Seleccionar periodo día / mes
                        </h2>

                    </div>

                    {/* Selección del tipo de periodo */}
                    <div className="flex gap-2 mb-4">

                        <button
                            onClick={() => setPeriodo("dia")}
                            className={`flex-1 py-3 rounded-xl font-semibold transition ${
                                periodo === "dia"
                                    ? "bg-green-700 text-white shadow-sm"
                                    : "bg-green-50 text-green-700 hover:bg-green-100"
                            }`}
                        >
                            Por día
                        </button>

                        <button
                            onClick={() => setPeriodo("mes")}
                            className={`flex-1 py-3 rounded-xl font-semibold transition ${
                                periodo === "mes"
                                    ? "bg-green-700 text-white shadow-sm"
                                    : "bg-green-50 text-green-700 hover:bg-green-100"
                            }`}
                        >
                            Por mes
                        </button>

                    </div>

                    {/* Selector de fecha o mes */}
                    {periodo === "dia" ? (

                        <div>

                            <label className="block text-sm font-medium text-slate-600 mb-2">
                                Selecciona el día que deseas consultar
                            </label>

                            <input
                                type="date"
                                value={fechaSeleccionada}
                                onChange={(e) => setFechaSeleccionada(e.target.value)}
                                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                            />

                        </div>

                    ) : (

                        <div>

                            <label className="block text-sm font-medium text-slate-600 mb-2">
                                Selecciona el mes que deseas consultar
                            </label>

                            <input
                                type="month"
                                value={mesSeleccionado}
                                onChange={(e) => setMesSeleccionado(e.target.value)}
                                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                            />

                        </div>

                    )}

                    {/* Limpiar selección */}
                    {(fechaSeleccionada || mesSeleccionado) && (

                        <button
                            onClick={limpiarFiltros}
                            className="mt-4 flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800 transition"
                        >
                            <X size={16} />
                            Mostrar todo el historial
                        </button>

                    )}

                </section>

                     {/* Resumen de consumo */}
                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <h2 className="text-lg font-semibold text-slate-800">
                        Cantidad de agua dispensada
                    </h2>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">

                        {resumen.map(({ titulo, valor, icono: Icono }) => (

                            <div
                                key={titulo}
                                className="bg-green-50 rounded-2xl p-4"
                            >

                                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-green-700">
                                    <Icono size={18} />
                                </div>

                                <p className="text-xs text-slate-500 mt-3">
                                    {titulo}
                                </p>

                                <p className="text-xl font-bold text-slate-800 mt-1">
                                    {valor}
                                </p>

                            </div>

                        ))}

                    </div>

                </section>


                {/* Título del historial */}
                <div className="flex items-center justify-between pt-1">

                    <h2 className="text-lg font-semibold text-slate-800">
                        Mis últimas dispensaciones
                    </h2>

                    {!cargando && !error && (
                        <span className="text-sm text-slate-500">
                            {registrosFiltrados.length} registros
                        </span>
                    )}

                </div>

                {/* Cargando */}
                {cargando && (
                    <p className="text-center text-slate-500 py-6">
                        Cargando...
                    </p>
                )}

                {/* Error */}
                {!cargando && error && (

                    <div className="bg-white rounded-3xl shadow-md border border-red-100 p-6 text-center text-red-600">
                        No fue posible obtener tu historial.
                    </div>

                )}

                {/* Sin registros */}
                {!cargando && !error && registrosFiltrados.length === 0 && (

                    <section className="bg-white rounded-3xl shadow-md border border-green-100 p-8 text-center">

                        <div className="mx-auto w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                            <Droplets size={36} />
                        </div>

                        <h3 className="text-xl font-bold text-slate-800 mt-5">
                            {registros.length === 0
                                ? "Aún no tienes dispensaciones"
                                : "No hay dispensaciones en este periodo"}
                        </h3>

                        <p className="text-slate-500 mt-2">
                            {registros.length === 0
                                ? "Cuando realices tu primer llenado, aparecerá aquí."
                                : "Intenta seleccionar otra fecha o mes para consultar tus consumos."}
                        </p>

                        {registros.length === 0 && (

                            <button
                                onClick={() => navigate("/dashboard")}
                                className="mt-6 w-full bg-green-700 hover:bg-green-800 transition rounded-3xl py-4 text-white shadow-lg flex justify-center items-center gap-3 font-bold"
                            >
                                <QrCode size={22} />
                                Generar QR
                            </button>

                        )}

                    </section>

                )}

                {/* Registros filtrados */}
                {!cargando && !error && registrosFiltrados.map((registro) => {

                    const estado = ESTADOS[registro.estado] ?? ESTADO_DEFECTO;
                    const IconoEstado = estado.icono;

                    return (

                        <article
                            key={registro.clvRegistro}
                            className="bg-white rounded-3xl shadow-md border border-green-100 p-5"
                        >

                            <div className="flex items-center gap-3">

                                <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                                    <Droplets size={22} />
                                </div>

                                <p className="text-2xl font-bold text-slate-800">
                                    {Number(registro.litrosReales) || 0} L
                                </p>

                            </div>

                            <div className="mt-4 flex justify-between text-sm text-slate-600">
                                <span>
                                    Solicitado: <strong>{registro.litrosSolicitados} L</strong>
                                </span>

                                <span>
                                    Real: <strong>{registro.litrosReales} L</strong>
                                </span>
                            </div>

                            <div className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${estado.clases}`}>
                                <IconoEstado size={16} />
                                {registro.estado}
                            </div>

                            <div className="mt-4 flex justify-between text-sm text-slate-500">

                                <span className="flex items-center gap-1">
                                    <CalendarDays size={15} />
                                    {formatearFecha(registro.fecha)}
                                </span>

                                <span className="flex items-center gap-1">
                                    <Clock size={15} />
                                    {registro.hora ?? "--"}
                                </span>

                            </div>

                            <p className="mt-3 text-sm text-slate-400">
                                {dispensador?.nombre ?? "Dispensador UTSEM"}
                            </p>

                        </article>

                    );

                })}

            </div>

        </div>

    );

}

export default MyHistory;
