
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { normalizarTexto, obtenerMensajeError } from "../../utils/validaciones";

function Login() {

    const navigate = useNavigate();

    const [matricula, setMatricula] = useState("");
    const [password, setPassword] = useState("");
    const [errores, setErrores] = useState({ matricula: "", password: "" });
    const [cargando, setCargando] = useState(false);
    const [errorAutorizacionUsada, setErrorAutorizacionUsada] = useState(false);
    const [mensajeError, setMensajeError] = useState("");

    const validarCampo = (campo, valor) => {

        if (campo === "matricula") {

            const limpio = valor.trim();

            if (!limpio) {
                return "Ingresa tu matrícula o correo electrónico.";
            }

            if (limpio.includes("@")) {
                const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return correoValido.test(limpio)
                    ? ""
                    : "Ingresa un correo electrónico válido.";
            }

            return /^[A-Za-z0-9]{1,20}$/.test(limpio)
                ? ""
                : "Ingresa una matrícula válida.";
        }

        if (campo === "password") {
            if (!valor) {
                return "La contraseña es obligatoria.";
            }
            return "";
        }

        return "";
    };

    const manejarCambio = (campo, valor) => {

        if (campo === "matricula") setMatricula(valor);
        if (campo === "password") setPassword(valor);

        setErrores((prev) => ({
            ...prev,
            [campo]: validarCampo(campo, valor)
        }));

        // Limpiar error de autorización cuando el usuario modifica los datos
        if (errorAutorizacionUsada) {
            setErrorAutorizacionUsada(false);
            setMensajeError("");
        }
    };

    const validarFormulario = () => {

        const siguienteErrores = {
            matricula: validarCampo("matricula", matricula),
            password: validarCampo("password", password)
        };

        setErrores(siguienteErrores);

        return !siguienteErrores.matricula && !siguienteErrores.password;
    };

    const iniciarSesion = async () => {

        if (cargando) return;

        if (!validarFormulario()) {
            return;
        }

        setErrorAutorizacionUsada(false);
        setMensajeError("");

        setCargando(true);

        try {

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/auth/login`,
                {
                    matricula: matricula.trim().toLowerCase(),
                    password: password
                }
            );

            if (response.data.success) {

                localStorage.setItem("nombre", response.data.nombre);
                localStorage.setItem("rol", response.data.rol);
                localStorage.setItem("clvUsuario", response.data.clvUsuario);

                alert("Bienvenido " + response.data.nombre);

                if (response.data.rol === "ROL001") {
                    navigate("/admin/dashboard");
                } else {
                    navigate("/dashboard");
                }

            } else {

                // Detectar si el error es por autorización de visitante ya utilizada
                if (response.data.codigo === "VISITANTE_AUTORIZACION_UTILIZADA"
                    || response.data.codigo === "VISITANTE_BLOQUEO_24H") {
                    setErrorAutorizacionUsada(true);
                    setMensajeError(response.data.mensaje);
                } else if (response.data.codigo === "EMAIL_NO_VERIFICADO") {
                    navigate("/verificar-correo", {
                        state: { correo: matricula.trim().toLowerCase(), codigoEnviado: false }
                    });
                } else {
                    alert(response.data.mensaje || "No fue posible iniciar sesión.");
                }

            }

        } catch (error) {

            alert(obtenerMensajeError(error, "No fue posible conectar con el servidor."));

        } finally {

            setCargando(false);

        }
    };

    return (

        <div className="min-h-screen bg-green-700 flex justify-center items-center">

            <div className="bg-white rounded-2xl shadow-xl p-10 w-96">

                <img
                    src="/logo-utsem.png"
                    alt="Logo UTSEM"
                    className="mx-auto h-28 w-28 rounded-full object-cover"
                />

                <h1 className="mt-4 text-3xl font-bold text-center text-green-700">
                    Dispensador UTSEM
                </h1>

                <p className="text-center text-gray-500 mt-2">
                    Sistema Inteligente de Agua
                </p>

                {errorAutorizacionUsada && (
                    <div className="mt-6 bg-orange-50 border border-orange-200 rounded-lg p-4">
                        <p className="text-orange-800 text-sm font-semibold">
                            Acceso no disponible
                        </p>
                        <p className="text-orange-700 text-sm mt-2">
                            {mensajeError}
                        </p>
                    </div>
                )}

                <input
                    type="text"
                    autoComplete="username"
                    className={`w-full border rounded-lg p-3 mt-8 ${
                        errores.matricula ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Matrícula o correo electrónico"
                    value={matricula}
                    maxLength={150}
                    onChange={(e) => manejarCambio("matricula", e.target.value)}
                    onBlur={(e) => manejarCambio("matricula", e.target.value)}
                />

                {errores.matricula ? (
                    <p className="text-red-600 text-sm mt-1">
                        {errores.matricula}
                    </p>
                ) : null}

                <input
                    className={`w-full border rounded-lg p-3 mt-4 ${
                        errores.password ? "border-red-500" : "border-gray-300"
                    }`}
                    type="password"
                    autoComplete="current-password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => manejarCambio("password", e.target.value)}
                    onBlur={(e) => manejarCambio("password", e.target.value)}
                />

                {errores.password ? (
                    <p className="text-red-600 text-sm mt-1">
                        {errores.password}
                    </p>
                ) : null}

                <button
                    onClick={iniciarSesion}
                    disabled={cargando || errorAutorizacionUsada}
                    className="w-full bg-green-700 text-white rounded-lg py-3 mt-6 hover:bg-green-800 transition disabled:opacity-60"
                >
                    {cargando ? "Validando..." : "Iniciar sesión"}
                </button>

                <p className="text-center mt-6 text-gray-500">
                    ¿No tienes una cuenta?
                </p>

                <button
                    onClick={() => navigate("/register")}
                    className="w-full mt-3 border border-green-700 text-green-700 rounded-lg py-3 hover:bg-green-50 transition disabled:opacity-60"
                >
                    Registrarse
                </button>

                <button
                    onClick={() => navigate("/registro-visitante")}
                    className="w-full mt-4 text-sm text-green-700 hover:underline disabled:opacity-60"
                >
                    ¿Eres visitante? Crear cuenta
                </button>

            </div>

        </div>
    );
}

export default Login;
