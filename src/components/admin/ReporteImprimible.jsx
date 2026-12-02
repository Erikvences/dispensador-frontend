
function formatearFecha(fecha) {
    if (!fecha) return "--";

    const [anio, mes, dia] = String(fecha).slice(0, 10).split("-");
    return `${dia}/${mes}/${anio}`;
}

function formatearNumero(valor) {
    return Number(valor ?? 0).toFixed(2);
}

function ReporteImprimible({ reporte, registros, periodoTexto }) {

    const fechaGeneracion = new Date().toLocaleString("es-MX");
    const nombreArchivo = `Reporte_Consumo_UTSEM_${periodoTexto.replaceAll("/", "-").replaceAll(" — ", "_al_").replaceAll(" ", "_")}`;

    const estados = [
        { clave: "completadas", nombre: "Completadas" },
        { clave: "canceladas", nombre: "Canceladas" },
        { clave: "interrumpidas", nombre: "Interrumpidas" },
        { clave: "fallidas", nombre: "Fallidas" }
    ];

    const datosGrafica = (reporte.labels ?? []).map((label, index) => ({
        label,
        litros: Number(reporte.datos?.[index] ?? 0)
    }));

    return (
        <>
            <style>
                {`
                    @media screen {
                        .reporte-imprimible {
                            display: none !important;
                        }
                    }

                    @media print {
                        @page {
                            size: A4;
                            margin: 15mm;
                        }

                        body * {
                            visibility: hidden !important;
                        }

                        .reporte-imprimible,
                        .reporte-imprimible * {
                            visibility: visible !important;
                        }

                        .reporte-imprimible {
                            display: block !important;
                            position: absolute !important;
                            left: 0 !important;
                            top: 0 !important;
                            width: 100% !important;
                            color: #1e293b !important;
                            background: white !important;
                            font-family: Arial, sans-serif !important;
                        }

                        .reporte-imprimible table {
                            width: 100%;
                            border-collapse: collapse;
                        }

                        .reporte-imprimible th,
                        .reporte-imprimible td {
                            border: 1px solid #d1d5db;
                            padding: 7px;
                            font-size: 10px;
                            text-align: left;
                        }

                        .reporte-imprimible th {
                            background: #e8f5ec !important;
                            print-color-adjust: exact;
                            -webkit-print-color-adjust: exact;
                        }

                        .reporte-imprimible .salto-pagina {
                            break-before: page;
                            page-break-before: always;
                        }

                        .reporte-imprimible .evitar-corte {
                            break-inside: avoid;
                            page-break-inside: avoid;
                        }

                        .reporte-imprimible .barra {
                            print-color-adjust: exact;
                            -webkit-print-color-adjust: exact;
                        }
                    }
                `}
            </style>

            <main
    className="reporte-imprimible text-slate-800"
    data-nombre-archivo={nombreArchivo}
>

                {/* ENCABEZADO */}
                <header className="text-center border-b-2 border-green-700 pb-4 mb-6">

                    <h1 className="text-2xl font-bold text-green-800">
                        UNIVERSIDAD TECNOLÓGICA DEL SUR DEL ESTADO DE MÉXICO
                    </h1>

                    <h2 className="text-lg font-semibold mt-2">
                        DISPENSADOR DE AGUA UTSEM
                    </h2>

                    <p className="text-xl font-bold mt-5">
                        REPORTE DE CONSUMO DE AGUA
                    </p>

                    <p className="text-sm mt-2">
                        Periodo: {periodoTexto}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                        Fecha de generación: {fechaGeneracion}
                    </p>

                </header>

                {/* RESUMEN */}
                <section className="mb-7">

                    <h2 className="text-lg font-bold border-b border-gray-300 pb-2 mb-3">
                        1. Resumen estadístico
                    </h2>

                    <table>
                        <thead>
                            <tr>
                                <th>Litros consumidos</th>
                                <th>Dispensaciones registradas</th>
                                <th>Usuarios atendidos</th>
                                <th>Tiempo promedio</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>{formatearNumero(reporte.litros)} L</td>
                                <td>{reporte.llenados ?? 0}</td>
                                <td>{reporte.usuarios ?? 0}</td>
                                <td>{formatearNumero(reporte.tiempoPromedio)} s</td>
                            </tr>
                        </tbody>
                    </table>

                </section>

                {/* GRÁFICA */}
                <section className="mb-7 evitar-corte">

                    <h2 className="text-lg font-bold border-b border-gray-300 pb-2 mb-3">
                        2. Consumo de agua
                    </h2>

                    {datosGrafica.length === 0 ? (

                        <p className="text-sm text-gray-500">
                            No existen datos de consumo para representar gráficamente.
                        </p>

                    ) : (

                        <table>
                            <thead>
                                <tr>
                                    <th>Periodo</th>
                                    <th>Litros consumidos</th>
                                </tr>
                            </thead>

                            <tbody>
                                {datosGrafica.map((dato, index) => (
                                    <tr key={`${dato.label}-${index}`}>
                                        <td>{dato.label}</td>
                                        <td>{formatearNumero(dato.litros)} L</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                    )}

                </section>

                {/* ESTADOS */}
                <section className="mb-7 evitar-corte">

                    <h2 className="text-lg font-bold border-b border-gray-300 pb-2 mb-3">
                        3. Estado de las dispensaciones
                    </h2>

                    <table>
                        <thead>
                            <tr>
                                <th>Estado</th>
                                <th>Cantidad</th>
                            </tr>
                        </thead>

                        <tbody>
                            {estados.map((estado) => (
                                <tr key={estado.clave}>
                                    <td>{estado.nombre}</td>
                                    <td>
                                        {reporte.estados?.[estado.clave] ?? 0}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                </section>

                {/* DETALLE */}
                <section className="salto-pagina">

                    <h2 className="text-lg font-bold border-b border-gray-300 pb-2 mb-3">
                        4. Detalle de dispensaciones
                    </h2>

                    <p className="text-sm mb-4">
                        Registros encontrados: {registros.length}
                    </p>

                    {registros.length === 0 ? (

                        <p className="text-sm text-gray-500">
                            No existen dispensaciones registradas durante este periodo.
                        </p>

                    ) : (

                        <table>
                            <thead>
                                <tr>
                                    <th>Fecha</th>
                                    <th>Hora</th>
                                    <th>Usuario</th>
                                    <th>Matrícula</th>
                                    <th>Solicitado</th>
                                    <th>Real</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>

                            <tbody>
                                {registros.map((registro, index) => (
                                    <tr key={registro.clvRegistro ?? index}>
                                        <td>{formatearFecha(registro.fecha)}</td>
                                        <td>{registro.hora ?? "--"}</td>
                                        <td>{registro.nombreUsuario ?? "Sin nombre"}</td>
                                        <td>{registro.matriculaUsuario ?? "--"}</td>
                                        <td>
                                            {formatearNumero(registro.litrosSolicitados)} L
                                        </td>
                                        <td>
                                            {formatearNumero(registro.litrosReales)} L
                                        </td>
                                        <td>
                                            {registro.estado === "ERROR"
                                                ? "FALLIDA"
                                                : registro.estado}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                    )}

                </section>

                {/* PIE */}
                <footer className="mt-8 pt-3 border-t border-gray-300 text-center">

                    <p className="text-xs text-gray-500">
                        Dispensador de Agua UTSEM
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                        Reporte generado por el sistema administrativo.
                    </p>

                </footer>

            </main>
        </>
    );
}

export default ReporteImprimible;
