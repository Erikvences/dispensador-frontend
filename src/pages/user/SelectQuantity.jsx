import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Droplets, AlertCircle } from "lucide-react";
import axios from "axios";
import { normalizarTexto, obtenerMensajeError } from "../../utils/validaciones";

function SelectQuantity() {

    const navigate = useNavigate();

    const clvUsuario = localStorage.getItem("clvUsuario");
    const rol = localStorage.getItem("rol");
    const esVisitante = rol === "ROL003";

    const [generando, setGenerando] = useState(false);
    const [litrosSeleccionados, setLitrosSeleccionados] = useState(null);
    const [autorizacionUsada, setAutorizacionUsada] = useState(false);
    const [cargandoEstado, setCargandoEstado] = useState(esVisitante);

    // Consultar estado de autorización para visitantes
    useEffect(() => {
        if (esVisitante) {
            const consultarAutorizacion = async () => {
                try {
                    const response = await axios.get(
                        `${import.meta.env.VITE_API_URL}/api/sesionqr/autorización-visitante/${clvUsuario}`
                    );
                    setAutorizacionUsada(response.data.utilizada);
                } catch (error) {
                    console.error("Error consultando estado de autorización:", error);
                } finally {
                    setCargandoEstado(false);
                }
            };
            consultarAutorizacion();
        }
    }, [esVisitante, clvUsuario]);

    const seleccionarCantidad = async (litros) => {
        if (generando) return;

        const usuario = normalizarTexto(clvUsuario);
        if (!usuario) {
            alert("No fue posible identificar al usuario.");
            return;
        }

        if (litros !== 1 && litros !== 1.5) {
            alert("Solo se permiten 1 litro o 1.5 litros.");
            return;
        }

        setGenerando(true);
        setLitrosSeleccionados(litros);

        try {

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/sesionqr/generar`,
                {
                    clvUsuario: usuario,
                    litros
                }
            );

            navigate("/qr", { state: { tokenQR: response.data.tokenQR } });

        } catch (error) {

            console.error(error);

            alert(obtenerMensajeError(error, "No fue posible generar la sesión."));

        } finally {

            setGenerando(false);
            setLitrosSeleccionados(null);

        }

    };

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100">

            <div className="bg-green-700 text-white p-6 rounded-b-3xl shadow-lg">

                <button
                    onClick={() => navigate("/dashboard")}
                    className="mb-4"
                >
                    <ArrowLeft />
                </button>

                <h1 className="text-3xl font-bold">

                    Selecciona la cantidad

                </h1>

            </div>

            <div className="p-6 space-y-5">

                {/* Alerta para visitantes con autorización utilizada */}
                {esVisitante && autorizacionUsada && (
                    <div className="bg-red-50 border border-red-200 rounded-3xl p-6 flex gap-4">
                        <AlertCircle className="text-red-600 shrink-0 mt-1" size={24} />
                        <div>
                            <h3 className="font-bold text-red-800">Autorización utilizada</h3>
                            <p className="text-red-700 text-sm mt-1">
                                Ya completaste la dispensación autorizada durante tu visita. No puedes generar más códigos QR.
                            </p>
                        </div>
                    </div>
                )}

                {!cargandoEstado && !autorizacionUsada && (
                    <>
                        <button

                            onClick={() => seleccionarCantidad(1)}
                            disabled={generando}

                            className="bg-white w-full rounded-3xl shadow-lg p-8 hover:scale-105 transition disabled:opacity-60 disabled:hover:scale-100"

                        >

                            <Droplets
                                size={60}
                                className="mx-auto text-green-700"
                            />

                            <h2 className="text-3xl font-bold mt-4">

                                {generando && litrosSeleccionados === 1 ? "Generando QR..." : "1 Litro"}

                            </h2>

                        </button>

                        <button

                            onClick={() => seleccionarCantidad(1.5)}
                            disabled={generando}

                            className="bg-white w-full rounded-3xl shadow-lg p-8 hover:scale-105 transition disabled:opacity-60 disabled:hover:scale-100"

                        >

                            <Droplets
                                size={60}
                                className="mx-auto text-green-700"
                            />

                            <h2 className="text-3xl font-bold mt-4">

                                {generando && litrosSeleccionados === 1.5 ? "Generando QR..." : "1.5 Litros"}

                            </h2>

                        </button>
                    </>
                )}

                {cargandoEstado && (
                    <div className="text-center py-8">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-700"></div>
                        <p className="text-slate-600 mt-4">Cargando información...</p>
                    </div>
                )}

            </div>

        </div>

    );

}

export default SelectQuantity;
