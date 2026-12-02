import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { AlertCircle, Droplets, LoaderCircle } from "lucide-react";

function Dispensing() {

    const navigate = useNavigate();
    const location = useLocation();
    const [estado, setEstado] = useState("CONSULTANDO");
    const [errorConsulta, setErrorConsulta] = useState("");

    const clvUsuario = localStorage.getItem("clvUsuario");
    const tokenQR = location.state?.tokenQR;

    useEffect(() => {
        let activa = true;
        let timer;
        let token = tokenQR;

        async function consultarEstado() {
            try {
                if (!token) {
                    if (!clvUsuario) {
                        throw new Error("No fue posible identificar al usuario.");
                    }
                    const activaResponse = await axios.get(
                        `${import.meta.env.VITE_API_URL}/api/sesionqr/activa/${clvUsuario}`
                    );
                    token = activaResponse.data?.tokenQR;
                    if (!token) {
                        throw new Error("No se encontró la sesión. No es posible determinar el resultado.");
                    }
                }

                const response = await axios.post(
                    `${import.meta.env.VITE_API_URL}/api/sesionqr/estado`,
                    { tokenQR: token }
                );
                if (!activa) return;

                const { estado: estadoActual, motivo } = response.data;
                setErrorConsulta("");

                if (estadoActual === "UTILIZADA") {
                    navigate("/completed", { state: { completada: true }, replace: true });
                    return;
                }
                if (["CANCELADA", "FALLIDA", "EXPIRADA"].includes(estadoActual)) {
                    navigate("/completed", { state: { cancelada: true, motivo }, replace: true });
                    return;
                }
                if (estadoActual === "ACTIVA") {
                    navigate("/qr", { state: { tokenQR: token }, replace: true });
                    return;
                }
                if (!["EN_PROCESO", "EN_PAUSA"].includes(estadoActual)) {
                    throw new Error("El estado de la sesión es desconocido.");
                }
                setEstado(estadoActual);
            } catch (error) {
                if (!activa) return;
                setErrorConsulta(error.response?.data?.mensaje || error.message || "Error de conexión.");
            }

            if (activa) timer = setTimeout(consultarEstado, 2000);
        }

        consultarEstado();
        return () => {
            activa = false;
            clearTimeout(timer);
        };
    }, [clvUsuario, navigate, tokenQR]);

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100 flex items-center justify-center">

            <div className="bg-white shadow-2xl rounded-3xl p-10 w-105 text-center">

                {errorConsulta ? (
                    <>
                        <AlertCircle size={70} className="mx-auto text-yellow-600" />
                        <h1 className="text-2xl font-bold text-yellow-600 mt-6">
                            No se pudo consultar la sesión
                        </h1>
                        <p className="text-gray-600 mt-4">{errorConsulta}</p>
                        <p className="text-sm text-gray-500 mt-4">Reintentando la consulta...</p>
                        <button onClick={() => navigate("/dashboard")} className="mt-6 text-green-700 underline">
                            Volver al inicio
                        </button>
                    </>
                ) : estado === "CONSULTANDO" ? (
                    <p className="text-gray-600">Consultando el estado de la sesión...</p>
                ) : estado === "EN_PAUSA" ? (
                    <>

                        <div className="flex justify-center">

                            <AlertCircle
                                size={70}
                                className="text-yellow-600"
                            />

                        </div>

                        <h1 className="text-3xl font-bold text-yellow-600 mt-6">

                            Dispensado pausado

                        </h1>

                        <p className="text-gray-600 mt-4">

                            Se detectó que retiraste la botella.

                        </p>

                        <p className="text-gray-600 mt-2">

                            Colócala nuevamente para continuar sin reiniciar.

                        </p>

                        <p className="text-sm text-gray-500 mt-5">

                            El proceso se cancelará después de una segunda retirada.

                        </p>

                        <div className="flex justify-center mt-8">

                            <LoaderCircle
                                size={45}
                                className="animate-spin text-yellow-600"
                            />

                        </div>

                    </>
                ) : (
                    <>

                <div className="flex justify-center">

                    <Droplets
                        size={70}
                        className="text-green-700"
                    />

                </div>

                <h1 className="text-3xl font-bold text-green-700 mt-6">

                    Dispensando agua

                </h1>

                <p className="text-gray-600 mt-4">

                    Tu código QR fue validado correctamente.

                </p>

                <p className="text-gray-600 mt-2">

                    El dispensador está llenando tu botella.

                </p>

                <p className="text-gray-600">

                    Por favor espera unos segundos...

                </p>

                <div className="flex justify-center mt-8">

                    <LoaderCircle
                        size={45}
                        className="animate-spin text-green-700"
                    />

                </div>

                <div className="mt-8">

                    <div className="w-full bg-gray-200 rounded-full h-3">

                        <div className="bg-green-700 h-3 rounded-full animate-pulse w-full"></div>

                    </div>

                </div>

                <p className="text-sm text-gray-500 mt-5">

                    ⚠️ No retires la botella hasta que el proceso finalice.

                </p>

                    </>
                )}

            </div>

        </div>

    );

}

export default Dispensing;