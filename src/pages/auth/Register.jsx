import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Eye, EyeOff, UserPlus } from "lucide-react";
import { normalizarTexto, validarApellidoMaterno, validarContrasena, validarMatricula, validarNombre, obtenerMensajeError } from "../../utils/validaciones";

function Register() {

    const navigate = useNavigate();

    const [nombreusu, setNombreusu] = useState("");
    const [apepatusu, setApepatusu] = useState("");
    const [apematusu, setApematusu] = useState("");
    const [matriculausu, setMatriculausu] = useState("");
    const [contrasenausu, setContrasenausu] = useState("");
    const [confirmarContrasena, setConfirmarContrasena] = useState("");
    const [mostrarContrasena, setMostrarContrasena] = useState(false);
    const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
    const [registrando, setRegistrando] = useState(false);
    const [errores, setErrores] = useState({
        nombreusu: "",
        apepatusu: "",
        apematusu: "",
        matriculausu: "",
        contrasenausu: "",
        confirmarContrasena: ""
    });

    function validarFormulario() {
        const siguienteErrores = {
            nombreusu: validarNombre(nombreusu),
            apepatusu: validarNombre(apepatusu),
            apematusu: validarApellidoMaterno(apematusu),
            matriculausu: validarMatricula(matriculausu),
            contrasenausu: validarContrasena(contrasenausu),
            confirmarContrasena: ""
        };

        if (!normalizarTexto(contrasenausu) || !normalizarTexto(confirmarContrasena)) {
            siguienteErrores.confirmarContrasena = "Confirma tu contraseña.";
        } else if (contrasenausu !== confirmarContrasena) {
            siguienteErrores.confirmarContrasena = "Las contraseñas no coinciden.";
        }

        setErrores(siguienteErrores);
        return !siguienteErrores.nombreusu && !siguienteErrores.apepatusu && !siguienteErrores.apematusu && !siguienteErrores.matriculausu && !siguienteErrores.contrasenausu && !siguienteErrores.confirmarContrasena;
    }

    function manejarCambio(campo, valor) {
        const setters = {
            nombreusu: setNombreusu,
            apepatusu: setApepatusu,
            apematusu: setApematusu,
            matriculausu: setMatriculausu,
            contrasenausu: setContrasenausu,
            confirmarContrasena: setConfirmarContrasena
        };

        setters[campo](valor);

        const validadores = {
            nombreusu: () => validarNombre(valor),
            apepatusu: () => validarNombre(valor),
            apematusu: () => validarApellidoMaterno(valor),
            matriculausu: () => validarMatricula(valor),
            contrasenausu: () => validarContrasena(valor),
            confirmarContrasena: () => {
                if (!normalizarTexto(valor)) return "Confirma tu contraseña.";
                if (contrasenausu !== valor) return "Las contraseñas no coinciden.";
                return "";
            }
        };

        setErrores((prev) => ({ ...prev, [campo]: validadores[campo]() }));
    }

    async function registrarUsuario() {
        if (registrando) return;

        if (!validarFormulario()) {
            return;
        }

        setRegistrando(true);

        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/usuarios/registro`,
                {
                    nombreusu: normalizarTexto(nombreusu),
                    apepatusu: normalizarTexto(apepatusu),
                    apematusu: normalizarTexto(apematusu),
                    matriculausu: normalizarTexto(matriculausu),
                    contrasenausu: normalizarTexto(contrasenausu)
                }
            );

            alert(response.data.mensaje || response.data.message || "Usuario registrado correctamente.");

            if (response.data.success) {
                navigate("/login");
            }
        } catch (error) {
            console.error(error);
            alert(obtenerMensajeError(error, "Ocurrió un error."));
        } finally {
            setRegistrando(false);
        }
    }

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100">

            <div className="bg-green-700 text-white rounded-b-[40px] shadow-xl p-8">

                <button
                    onClick={() => navigate("/login")}
                    className="mb-5"
                    disabled={registrando}
                >
                    <ArrowLeft size={28} />
                </button>

                <h1 className="text-3xl font-bold">
                    Crear cuenta
                </h1>

                <p className="opacity-90 mt-2">
                    Regístrate para utilizar el dispensador.
                </p>

            </div>

            <div className="p-6">

                <div className="bg-white rounded-3xl shadow-lg p-8">

                    <div className="flex justify-center">
                        <UserPlus
                            size={70}
                            className="text-green-700"
                        />
                    </div>

                    <div className="space-y-5 mt-8">

                        <div>
                            <label className="font-semibold">
                                Nombre
                            </label>
                            <input
                                className={`w-full border rounded-xl p-3 mt-2 ${errores.nombreusu ? "border-red-500" : "border-gray-300"}`}
                                value={nombreusu}
                                maxLength={50}
                                onChange={(e) => manejarCambio("nombreusu", e.target.value)}
                                onBlur={(e) => manejarCambio("nombreusu", e.target.value)}
                            />
                            {errores.nombreusu ? <p className="text-red-600 text-sm mt-1">{errores.nombreusu}</p> : null}
                        </div>

                        <div>
                            <label className="font-semibold">
                                Apellido paterno
                            </label>
                            <input
                                className={`w-full border rounded-xl p-3 mt-2 ${errores.apepatusu ? "border-red-500" : "border-gray-300"}`}
                                value={apepatusu}
                                maxLength={50}
                                onChange={(e) => manejarCambio("apepatusu", e.target.value)}
                                onBlur={(e) => manejarCambio("apepatusu", e.target.value)}
                            />
                            {errores.apepatusu ? <p className="text-red-600 text-sm mt-1">{errores.apepatusu}</p> : null}
                        </div>

                        <div>
                            <label className="font-semibold">
                                Apellido materno
                            </label>
                            <input
                                className={`w-full border rounded-xl p-3 mt-2 ${errores.apematusu ? "border-red-500" : "border-gray-300"}`}
                                value={apematusu}
                                maxLength={50}
                                onChange={(e) => manejarCambio("apematusu", e.target.value)}
                                onBlur={(e) => manejarCambio("apematusu", e.target.value)}
                            />
                            {errores.apematusu ? <p className="text-red-600 text-sm mt-1">{errores.apematusu}</p> : null}
                        </div>

                        <div>
                            <label className="font-semibold">
                                Matrícula
                            </label>
                            <input
                                className={`w-full border rounded-xl p-3 mt-2 ${errores.matriculausu ? "border-red-500" : "border-gray-300"}`}
                                value={matriculausu}
                                maxLength={9}
                                onChange={(e) => manejarCambio("matriculausu", e.target.value.replace(/\D/g, ""))}
                                onBlur={(e) => manejarCambio("matriculausu", e.target.value)}
                            />
                            {errores.matriculausu ? <p className="text-red-600 text-sm mt-1">{errores.matriculausu}</p> : null}
                        </div>

                        <div>
                            <label className="font-semibold">
                                Contraseña
                            </label>
                            <div className="relative mt-2">
                                <input
                                    type={mostrarContrasena ? "text" : "password"}
                                    className={`w-full border rounded-xl p-3 pr-12 ${errores.contrasenausu ? "border-red-500" : "border-gray-300"}`}
                                    value={contrasenausu}
                                    onChange={(e) => manejarCambio("contrasenausu", e.target.value)}
                                    onBlur={(e) => manejarCambio("contrasenausu", e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarContrasena(!mostrarContrasena)}
                                    className="absolute right-3 top-3 text-gray-600"
                                >
                                    {mostrarContrasena ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            {errores.contrasenausu ? <p className="text-red-600 text-sm mt-1">{errores.contrasenausu}</p> : null}
                        </div>

                        <div>
                            <label className="font-semibold">
                                Confirmar contraseña
                            </label>
                            <div className="relative mt-2">
                                <input
                                    type={mostrarConfirmar ? "text" : "password"}
                                    className={`w-full border rounded-xl p-3 pr-12 ${errores.confirmarContrasena ? "border-red-500" : "border-gray-300"}`}
                                    value={confirmarContrasena}
                                    onChange={(e) => manejarCambio("confirmarContrasena", e.target.value)}
                                    onBlur={(e) => manejarCambio("confirmarContrasena", e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarConfirmar(!mostrarConfirmar)}
                                    className="absolute right-3 top-3 text-gray-600"
                                >
                                    {mostrarConfirmar ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            {errores.confirmarContrasena ? <p className="text-red-600 text-sm mt-1">{errores.confirmarContrasena}</p> : null}
                        </div>

                    </div>

                    <button
                        onClick={registrarUsuario}
                        disabled={registrando}
                        className="w-full bg-green-700 hover:bg-green-800 transition rounded-xl text-white py-4 mt-8 disabled:opacity-60 disabled:hover:bg-green-700"
                    >
                        {registrando ? "Registrando..." : "Crear cuenta"}
                    </button>

                    <button
                        onClick={() => navigate("/login")}
                        disabled={registrando}
                        className="w-full mt-4 border border-green-700 text-green-700 rounded-xl py-4 hover:bg-green-50 transition disabled:opacity-60"
                    >
                        Ya tengo una cuenta
                    </button>

                </div>

            </div>

        </div>

    );

}

export default Register;
