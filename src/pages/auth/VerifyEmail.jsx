import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { obtenerMensajeError } from "../../utils/validaciones";

function VerifyEmail() {

    const navigate = useNavigate();
    const { state } = useLocation();

    const correo = state?.correo || "";

    const [codigo, setCodigo] = useState("");
    const [mensaje, setMensaje] = useState(
        state?.codigoEnviado
            ? "Si el correo es válido, te enviamos un código. Vence en 10 minutos."
            : "Solicita un código para verificar tu correo."
    );
    const [error, setError] = useState("");
    const [verificado, setVerificado] = useState(false);
    const [cargando, setCargando] = useState(false);

    async function solicitar() {
        if (cargando) return;
        setCargando(true);
        setError("");
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/auth/verificar-correo/solicitar`,
                { correo }
            );
            setMensaje(response.data.mensaje);
        } catch (e) {
            setError(obtenerMensajeError(e, "No fue posible solicitar el código."));
        } finally {
            setCargando(false);
        }
    }

    async function confirmar() {
        if (cargando) return;

        if (!/^\d{6}$/.test(codigo.trim())) {
            setError("Ingresa el código de 6 dígitos.");
            return;
        }

        setCargando(true);
        setError("");
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/auth/verificar-correo/confirmar`,
                { correo, codigo: codigo.trim() }
            );
            if (response.data.success) {
                setVerificado(true);
            } else {
                setError(response.data.mensaje);
            }
        } catch (e) {
            setError(obtenerMensajeError(e, "Código incorrecto o vencido."));
        } finally {
            setCargando(false);
        }
    }

    if (!correo) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <button onClick={() => navigate("/login")} className="text-green-700 underline">
                    Volver a iniciar sesión
                </button>
            </div>
        );
    }

    if (verificado) {
        return (
            <div className="min-h-screen bg-linear-to-b from-green-50 to-white flex items-center">
                <div className="max-w-md mx-auto px-5 w-full">
                    <section className="bg-white rounded-3xl shadow-md border border-green-100 p-8 text-center">
                        <h1 className="text-2xl font-bold text-slate-800">Correo verificado</h1>
                        <p className="text-slate-500 mt-2">
                            Ya puedes iniciar sesión para utilizar tu llenado de agua.
                        </p>
                        <button
                            onClick={() => navigate("/login")}
                            className="mt-6 w-full bg-green-700 hover:bg-green-800 transition rounded-3xl py-4 text-white font-bold"
                        >
                            Iniciar sesión
                        </button>
                    </section>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-linear-to-b from-green-50 to-white flex items-center">
            <div className="max-w-md mx-auto px-5 w-full">
                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-8">

                    <h1 className="text-2xl font-bold text-slate-800">Verifica tu correo</h1>

                    <p className="text-slate-500 mt-2 break-all">{correo}</p>
                    <p className="text-slate-500 mt-1 text-sm">{mensaje}</p>

                    <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        autoComplete="one-time-code"
                        placeholder="Código de 6 dígitos"
                        className="w-full border rounded-2xl p-3 mt-5 bg-white tracking-widest text-center text-xl focus:outline-none focus:ring-2 focus:ring-green-300"
                        value={codigo}
                        onChange={(e) => {
                            setCodigo(e.target.value.replace(/\D/g, ""));
                            setError("");
                        }}
                    />

                    {error ? <p className="text-red-600 text-sm mt-2">{error}</p> : null}

                    <button
                        onClick={confirmar}
                        disabled={cargando}
                        className="mt-5 w-full bg-green-700 hover:bg-green-800 transition rounded-3xl py-4 text-white font-bold disabled:opacity-60"
                    >
                        Verificar
                    </button>

                    <button
                        onClick={solicitar}
                        disabled={cargando}
                        className="mt-3 w-full border border-green-700 text-green-700 rounded-3xl py-3 hover:bg-green-50 transition disabled:opacity-60"
                    >
                        Enviar un código nuevo
                    </button>

                    <button
                        onClick={() => navigate("/login")}
                        className="mt-4 w-full text-sm text-green-700 hover:underline"
                    >
                        Volver a iniciar sesión
                    </button>

                </section>
            </div>
        </div>
    );
}

export default VerifyEmail;
