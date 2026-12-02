
import { useEffect, useState } from "react";
import axios from "axios";

import {
    RefreshCw,
    Droplets,
    Activity,
    Users,
    CalendarDays,
    Server,
    AlertCircle
} from "lucide-react";

import BottomNavAdmin from "../../components/admin/BottomNavAdmin";
import SideMenuAdmin from "../../components/admin/SideMenuAdmin";
import ReportChart from "../../components/admin/ReportChart";
import ReporteFiltros from "../../components/admin/ReporteFiltros";
import ReporteEstados from "../../components/admin/ReporteEstados";
import ReportePdfCard from "../../components/admin/ReportePdfCard";
import ReporteImprimible from "../../components/admin/ReporteImprimible";

const API = import.meta.env.VITE_API_URL;

const ESTADOS_VACIOS = {
    completadas: 0,
    canceladas: 0,
    interrumpidas: 0,
    fallidas: 0
};

function formatearFecha(valor) {
    if (!valor) return "--/--/----";

    const [anio, mes, dia] = valor.split("-");

    return `${dia}/${mes}/${anio}`;
}

function obtenerRango(periodo, fechaInicial, fechaFinal) {

    const hoy = new Date();

    const fechaLocal = (fecha) => {
        const anio = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, "0");
        const dia = String(fecha.getDate()).padStart(2, "0");

        return `${anio}-${mes}-${dia}`;
    };

    if (periodo === "PERSONALIZADO") {
        if (!fechaInicial || !fechaFinal) return "Selecciona ambas fechas";

        return `${formatearFecha(fechaInicial)} — ${formatearFecha(fechaFinal)}`;
    }

    if (periodo === "HOY") {
        const fecha = fechaLocal(hoy);
        return `${formatearFecha(fecha)} — ${formatearFecha(fecha)}`;
    }

    if (periodo === "SEMANA") {

        const inicio = new Date(hoy);
        const diaSemana = hoy.getDay();
        const diferencia = diaSemana === 0 ? -6 : 1 - diaSemana;

        inicio.setDate(hoy.getDate() + diferencia);

        const fin = new Date(inicio);
        fin.setDate(inicio.getDate() + 6);

        return `${formatearFecha(fechaLocal(inicio))} — ${formatearFecha(fechaLocal(fin))}`;
    }

    if (periodo === "MES") {

        const inicio = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
        const fin = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0);

        return `${formatearFecha(fechaLocal(inicio))} — ${formatearFecha(fechaLocal(fin))}`;
    }

    if (periodo === "AÑO") {

        const inicio = new Date(hoy.getFullYear(), 0, 1);
        const fin = new Date(hoy.getFullYear(), 11, 31);

        return `${formatearFecha(fechaLocal(inicio))} — ${formatearFecha(fechaLocal(fin))}`;
    }

    return "--";
}

function Reportes() {
    const [preparandoPdf, setPreparandoPdf] = useState(false);
const [datosImpresion, setDatosImpresion] = useState(null);

    const [periodo, setPeriodo] = useState("SEMANA");
    const [fechaInicial, setFechaInicial] = useState("");
    const [fechaFinal, setFechaFinal] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    const [reporte, setReporte] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");
    const [actualizacion, setActualizacion] = useState(0);

    const generarPDF = async () => {

    if (!reporte) return;

    try {

        setPreparandoPdf(true);
        setError("");

        const respuesta = await axios.get(
            `${API}/api/admin/historial`
        );

        const historial = Array.isArray(respuesta.data)
            ? respuesta.data
            : [];

        let inicio;
        let fin;

        const hoy = new Date();

        const fechaLocal = (fecha) => {
            const anio = fecha.getFullYear();
            const mes = String(fecha.getMonth() + 1).padStart(2, "0");
            const dia = String(fecha.getDate()).padStart(2, "0");

            return `${anio}-${mes}-${dia}`;
        };

        switch (periodo) {

            case "HOY":
                inicio = fechaLocal(hoy);
                fin = inicio;
                break;

            case "SEMANA": {
                const lunes = new Date(hoy);
                const diferencia = hoy.getDay() === 0
                    ? -6
                    : 1 - hoy.getDay();

                lunes.setDate(hoy.getDate() + diferencia);

                const domingo = new Date(lunes);
                domingo.setDate(lunes.getDate() + 6);

                inicio = fechaLocal(lunes);
                fin = fechaLocal(domingo);
                break;
            }

            case "MES": {
                inicio = fechaLocal(
                    new Date(hoy.getFullYear(), hoy.getMonth(), 1)
                );

                fin = fechaLocal(
                    new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0)
                );
                break;
            }

            case "AÑO":
                inicio = `${hoy.getFullYear()}-01-01`;
                fin = `${hoy.getFullYear()}-12-31`;
                break;

            case "PERSONALIZADO":
                inicio = fechaInicial;
                fin = fechaFinal;
                break;

            default:
                throw new Error("Periodo no válido.");
        }

        const registrosFiltrados = historial.filter((registro) => {

            const fecha = String(registro.fecha ?? "").slice(0, 10);

            return fecha >= inicio && fecha <= fin;

        });

        setDatosImpresion({
            reporte,
            registros: registrosFiltrados,
            periodoTexto: rango
        });

    } catch (err) {

        console.error("Error al preparar el PDF:", err);

        setError(
            "No fue posible obtener los registros para el PDF."
        );

    } finally {

        setPreparandoPdf(false);

    }

};

useEffect(() => {

    if (!datosImpresion) return;

    const imprimir = () => {
    const tituloOriginal = document.title;

    document.title = datosImpresion
        ? `Reporte_Consumo_UTSEM_${datosImpresion.periodoTexto
            .replaceAll("/", "-")
            .replaceAll(" — ", "_al_")
            .replaceAll(" ", "_")}`
        : "Reporte_Consumo_UTSEM";

    window.print();

    document.title = tituloOriginal;
};

    const temporizador = setTimeout(imprimir, 500);

    const finalizarImpresion = () => {
        setDatosImpresion(null);
    };

    window.addEventListener("afterprint", finalizarImpresion);

    return () => {
        clearTimeout(temporizador);
        window.removeEventListener("afterprint", finalizarImpresion);
    };

}, [datosImpresion]);

    // Consultar información real del backend
    useEffect(() => {

        let activo = true;

        const cargarReporte = async () => {

            if (
                periodo === "PERSONALIZADO" &&
                (!fechaInicial || !fechaFinal)
            ) {
                setReporte(null);
                setError("");
                setCargando(false);
                return;
            }

            if (
                periodo === "PERSONALIZADO" &&
                fechaInicial > fechaFinal
            ) {
                setReporte(null);
                setError("La fecha inicial no puede ser posterior a la fecha final.");
                setCargando(false);
                return;
            }

            try {

                setCargando(true);
                setError("");

                const parametros = { periodo };

                if (periodo === "PERSONALIZADO") {
                    parametros.fechaInicial = fechaInicial;
                    parametros.fechaFinal = fechaFinal;
                }

                const respuesta = await axios.get(
                    `${API}/api/reportes`,
                    { params: parametros }
                );

                if (activo) {
                    setReporte(respuesta.data);
                }

            } catch (err) {

                console.error("Error al obtener el reporte:", err);

                if (activo) {
                    setReporte(null);
                    setError(
                        err.response?.data?.message ||
                        "No fue posible obtener el reporte. Verifica la conexión con el servidor."
                    );
                }

            } finally {

                if (activo) {
                    setCargando(false);
                }

            }

        };

        cargarReporte();

        return () => {
            activo = false;
        };

    }, [periodo, fechaInicial, fechaFinal, actualizacion]);

    const resumen = reporte ? [
        {
            titulo: "Litros consumidos",
            valor: Number(reporte.litros ?? 0).toFixed(2),
            icono: <Droplets size={22} className="text-cyan-600" />
        },
        {
            titulo: "Dispensaciones realizadas",
            valor: reporte.llenados ?? 0,
            icono: <Activity size={22} className="text-green-600" />
        },
        {
            titulo: "Usuarios atendidos",
            valor: reporte.usuarios ?? 0,
            icono: <Users size={22} className="text-violet-600" />
        }
    ] : [];

    const rango = obtenerRango(periodo, fechaInicial, fechaFinal);

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100 pb-24">

            <SideMenuAdmin
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
            />

            <div className="p-5 max-w-3xl mx-auto">

                {/* Encabezado */}
                <div className="mb-6 flex items-start justify-between gap-4">

                    <div>

                        <h1 className="text-3xl font-bold">
                            Reportes
                        </h1>

                        <p className="mt-2 text-gray-600">
                            Analiza el consumo de agua del dispensador.
                        </p>

                    </div>

                    <button
                        type="button"
                        title="Actualizar reporte"
                        onClick={() => setActualizacion(valor => valor + 1)}
                        disabled={cargando}
                        className="rounded-full bg-white p-3 text-green-700 shadow-md hover:bg-green-50 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={20}
                            className={cargando ? "animate-spin" : ""}
                        />
                    </button>

                </div>

                {/* Filtros */}
                <ReporteFiltros
                    periodo={periodo}
                    onPeriodo={setPeriodo}
                    fechaInicial={fechaInicial}
                    fechaFinal={fechaFinal}
                    onFechaInicial={setFechaInicial}
                    onFechaFinal={setFechaFinal}
                />

                {/* Cargando */}
                {cargando && (

                    <div className="bg-white rounded-3xl shadow-md p-8 mb-6 text-center">

                        <RefreshCw
                            size={30}
                            className="mx-auto text-green-600 animate-spin"
                        />

                        <p className="mt-3 text-gray-500">
                            Consultando información del reporte...
                        </p>

                    </div>

                )}

                {/* Error */}
                {!cargando && error && (

                    <div className="bg-white rounded-3xl shadow-md border border-red-100 p-6 mb-6">

                        <div className="flex items-center gap-3 text-red-600">

                            <AlertCircle size={24} />

                            <h2 className="font-bold">
                                No se pudo generar el reporte
                            </h2>

                        </div>

                        <p className="text-sm text-gray-600 mt-3">
                            {error}
                        </p>

                    </div>

                )}

                {/* Seleccionar fechas personalizadas */}
                {!cargando &&
                    !error &&
                    periodo === "PERSONALIZADO" &&
                    (!fechaInicial || !fechaFinal) && (

                    <div className="bg-white rounded-3xl shadow-md p-6 mb-6 text-center">

                        <CalendarDays
                            size={32}
                            className="mx-auto text-green-600"
                        />

                        <p className="mt-3 font-semibold text-gray-800">
                            Selecciona el periodo que deseas consultar
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                            Indica una fecha inicial y una fecha final para generar tu reporte.
                        </p>

                    </div>

                )}

                {/* Información del reporte */}
                {!cargando && !error && reporte && (

                    <>

                        {/* Resumen */}
                        <h2 className="mb-3 text-lg font-bold text-gray-800">
                            Resumen del periodo
                        </h2>

                        <div className="grid grid-cols-3 gap-3 mb-6">

                            {resumen.map((item) => (

                                <div
                                    key={item.titulo}
                                    className="bg-white rounded-3xl shadow-md p-4 text-center"
                                >

                                    <div className="mx-auto w-fit">
                                        {item.icono}
                                    </div>

                                    <p className="text-2xl font-bold text-gray-800 mt-2 break-words">
                                        {item.valor}
                                    </p>

                                    <span className="text-xs text-gray-500">
                                        {item.titulo}
                                    </span>

                                </div>

                            ))}

                        </div>

                        {/* Gráfica */}
                        <div className="bg-white rounded-3xl shadow-md p-5 mb-6">

                            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">

                                <Droplets size={20} className="text-gray-700" />

                                <span>Consumo de agua</span>

                            </h2>

                            <ReportChart
                                labels={reporte.labels ?? []}
                                datos={reporte.datos ?? []}
                                periodo={periodo}
                            />

                            <p className="mt-4 font-semibold text-gray-800">
                                Consumo total: {Number(reporte.litros ?? 0).toFixed(2)} L
                            </p>

                        </div>

                        {/* Estados */}
                        <ReporteEstados
                            datos={reporte.estados ?? ESTADOS_VACIOS}
                        />

                        {/* Periodo consultado */}
                        <div className="bg-white rounded-3xl shadow-md p-5 mb-6">

                            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">

                                <CalendarDays size={20} className="text-gray-700" />

                                <span>Periodo consultado</span>

                            </h2>

                            <p className="text-xl font-bold text-gray-800">
                                {rango}
                            </p>

                            <span className="mt-2 text-sm text-gray-500 flex items-center gap-2">

                                <Server size={16} />

                                Dispensador UTSEM

                            </span>

                        </div>

                        {/* PDF */}
                        <ReportePdfCard
    descripcion="Genera un reporte con las estadísticas y los registros del periodo seleccionado."
    onGenerar={generarPDF}
    cargando={preparandoPdf}
/>

                    </>

                )}

            </div>

            <BottomNavAdmin
                onMenuClick={() => setMenuOpen(true)}
            />


            {datosImpresion && (
    <ReporteImprimible
        reporte={datosImpresion.reporte}
        registros={datosImpresion.registros}
        periodoTexto={datosImpresion.periodoTexto}
    />
)}

        </div>
        
        

    );

    
}

export default Reportes;
