import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import QRCode from "react-qr-code";
import { ArrowLeft } from "lucide-react";

function GenerateQR() {

    const navigate = useNavigate();
    const location = useLocation();
    const tokenSesion = useRef(location.state?.tokenQR || null);

    const nombre = localStorage.getItem("nombre");
    const clvUsuario = localStorage.getItem("clvUsuario");

    const [sesion, setSesion] = useState(null);
    const [tiempo, setTiempo] = useState(0);
    const [tiempoOriginal, setTiempoOriginal] = useState(0);
    const [cargando, setCargando] = useState(true);
    const tiempoOriginalRef = useRef(0);



    useEffect(() => {
        let activa = true;
        let timer;

        async function obtenerSesion() {
            try {
                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/api/sesionqr/activa/${clvUsuario}`
                );
                if (!activa) return;

                if (response.status === 204) {
                    if (tokenSesion.current) {
                        navigate("/dispensing", { state: { tokenQR: tokenSesion.current }, replace: true });
                    } else {
                        navigate("/select-quantity");
                    }
                    return;
                }

                if (tokenSesion.current && tokenSesion.current !== response.data.tokenQR) {
                    navigate("/dispensing", { state: { tokenQR: tokenSesion.current }, replace: true });
                    return;
                }

                setSesion(response.data);
                tokenSesion.current = response.data.tokenQR;

                if (response.data.estado === "EN_PROCESO" || response.data.estado === "EN_PAUSA") {
                    navigate("/dispensing", { state: { tokenQR: tokenSesion.current } });
                    return;
                }

                const fechaExpiracion = new Date(response.data.fechaExpiracion);
                const segundosRestantes = Math.max(0, Math.floor((fechaExpiracion - new Date()) / 1000));
                setTiempo(segundosRestantes);
                
                // Solo guardar el tiempo original la primera vez
                if (tiempoOriginalRef.current === 0) {
                    tiempoOriginalRef.current = segundosRestantes;
                    setTiempoOriginal(segundosRestantes);
                }
            } catch (error) {
                if (!activa) return;
                alert("No existe una sesión activa." + error.message);
                navigate("/select-quantity");
                return;
            } finally {
                if (activa) setCargando(false);
            }
            if (activa) timer = setTimeout(obtenerSesion, 2000);
        }

        obtenerSesion();
        return () => {
            activa = false;
            clearTimeout(timer);
        };
    }, [clvUsuario, navigate]);

    useEffect(() => {

        if (tiempo <= 0) return;

        const intervalo = setInterval(() => {

            setTiempo((prev) => prev - 1);

        }, 1000);

        return () => clearInterval(intervalo);

    }, [tiempo]);

    if (cargando) {

        return (

            <div className="min-h-screen flex justify-center items-center">

                Cargando...

            </div>

        );

    }

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100">

            <div className="bg-green-700 text-white p-6 rounded-b-3xl shadow-lg">

                <button

                    onClick={() => navigate("/dashboard")}

                    className="mb-4"

                >

                    <ArrowLeft/>

                </button>

                <h1 className="text-3xl font-bold">

                    Código QR

                </h1>

                <p className="opacity-90">

                    Hola {nombre}

                </p>

            </div>

            <div className="p-6">

                <div className="bg-white rounded-3xl shadow-xl p-8">

                    {

                        tiempo > 0 ?

                        <>

                            <div className="flex justify-center">

                                <QRCode

                                    value={sesion.tokenQR}

                                    size={220}

                                />

                            </div>

                            <h2 className="text-center text-2xl font-bold mt-6 text-green-700">

                                {sesion.litros} Litro{sesion.litros > 1 ? "s" : ""}

                            </h2>

                            <p className="text-center text-gray-500 mt-2">

                                Muestre este código al lector del dispensador.

                            </p>

                            <div className="mt-6">

                                <div className="w-full bg-gray-200 rounded-full h-3">

                                    <div

                                        className="bg-green-600 h-3 rounded-full"

                                        style={{

                                            width: `${tiempoOriginal > 0 ? (tiempo / tiempoOriginal) * 100 : 0}%`

                                        }}

                                    />

                                </div>

                            </div>

                            <p className="text-center text-red-600 font-bold text-2xl mt-5">

                                ⏱ {Math.floor(tiempo/60)}:
                                {(tiempo%60).toString().padStart(2,"0")}

                            </p>

                        </>

                        :

                        <>

                            <h2 className="text-center text-3xl font-bold text-red-600">

                                QR expirado

                            </h2>

                            <p className="text-center text-gray-500 mt-3">

                                Debes generar un nuevo código.

                            </p>

                            <button

                                onClick={() => navigate("/select-quantity")}

                                className="mt-8 w-full bg-green-700 text-white py-4 rounded-xl"

                            >

                                Generar nuevo QR

                            </button>

                        </>

                    }

                </div>

            </div>

        </div>

    );

}

export default GenerateQR;
