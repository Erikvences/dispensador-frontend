import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Eye, EyeOff, Lock } from "lucide-react";
import { normalizarTexto, validarContrasena, obtenerMensajeError } from "../../utils/validaciones";

function ChangePassword() {

    const navigate = useNavigate();

    const clvUsuario = localStorage.getItem("clvUsuario");
    const rol = localStorage.getItem("rol");

    const [passwordActual, setPasswordActual] = useState("");
    const [passwordNueva, setPasswordNueva] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");

    const [mostrarActual, setMostrarActual] = useState(false);
    const [mostrarNueva, setMostrarNueva] = useState(false);
    const [mostrarConfirmar, setMostrarConfirmar] = useState(false);

    const [loading, setLoading] = useState(false);
    const [errores, setErrores] = useState({});

    function validarFormulario() {
        const siguienteErrores = {};
        const actual = normalizarTexto(passwordActual);
        const nueva = normalizarTexto(passwordNueva);
        const confirmar = normalizarTexto(confirmarPassword);

        if (!actual) siguienteErrores.passwordActual = "Ingresa tu contraseña actual.";
        if (!nueva) siguienteErrores.passwordNueva = "Ingresa la nueva contraseña.";
        else {
            const error = validarContrasena(nueva);
            if (error) siguienteErrores.passwordNueva = error;
            else if (nueva === actual) siguienteErrores.passwordNueva = "La nueva contraseña debe ser diferente.";
        }
        if (!confirmar) siguienteErrores.confirmarPassword = "Confirma la nueva contraseña.";
        else if (nueva && confirmar && nueva !== confirmar) siguienteErrores.confirmarPassword = "Las contraseñas no coinciden.";

        setErrores(siguienteErrores);
        return Object.keys(siguienteErrores).length === 0;
    }

    function manejarCambio(campo, valor) {
        const setters = {
            passwordActual: setPasswordActual,
            passwordNueva: setPasswordNueva,
            confirmarPassword: setConfirmarPassword
        };
        setters[campo](valor);
        setErrores((prev) => ({ ...prev, [campo]: "" }));
    }

    async function cambiarPassword() {
        if (!validarFormulario()) {
            return;
        }

        try {

            setLoading(true);

            const response = await axios.post(

                `${import.meta.env.VITE_API_URL}/api/usuarios/cambiar-password`,

                {

                    clvUsuario,

                    passwordActual: normalizarTexto(passwordActual),

                    passwordNueva: normalizarTexto(passwordNueva),

                    confirmarPassword: normalizarTexto(confirmarPassword)

                }

            );

            alert(response.data.mensaje || "Contraseña actualizada correctamente.");

            localStorage.clear();

            navigate("/login");

        } catch (error) {

            alert(obtenerMensajeError(error, "No fue posible conectar con el servidor."));

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100">

            <div className="bg-green-700 text-white p-6 rounded-b-3xl shadow-lg">

                <button
                    onClick={() => (rol === "ROL001" ? navigate("/admin/dashboard") : navigate("/dashboard"))}
                    className="mb-4"
                >
                    <ArrowLeft />
                </button>

                <h1 className="text-3xl font-bold">

                    Cambiar contraseña

                </h1>

                <p className="opacity-90">

                    Actualiza la contraseña de tu cuenta.

                </p>

            </div>

            <div className="flex justify-center mt-10">

                <div className="bg-white shadow-xl rounded-3xl p-8 w-112.5">

                    <div className="flex justify-center mb-6">

                        <Lock
                            size={70}
                            className="text-green-700"
                        />

                    </div>

                    {/* CONTRASEÑA ACTUAL */}

                    <label className="font-semibold">

                        Contraseña actual

                    </label>

                    <div className="relative mt-2 mb-5">

                        <input

                            type={mostrarActual ? "text" : "password"}

                            className={`w-full border rounded-xl p-3 pr-12 ${errores.passwordActual ? "border-red-500" : "border-gray-300"}`}

                            value={passwordActual}

                            onChange={(e) =>
                                manejarCambio("passwordActual", e.target.value)
                            }

                            onBlur={(e) =>
                                manejarCambio("passwordActual", e.target.value)
                            }

                        />

                        <button

                            type="button"

                            onClick={() =>
                                setMostrarActual(!mostrarActual)
                            }

                            className="absolute right-3 top-3"

                        >

                            {

                                mostrarActual ?

                                <EyeOff size={22}/> :

                                <Eye size={22}/>

                            }

                        </button>

                    </div>
                    {errores.passwordActual ? <p className="text-red-600 text-sm -mt-2.5 mb-3">{errores.passwordActual}</p> : null}

                    {/* NUEVA */}

                    <label className="font-semibold">

                        Nueva contraseña

                    </label>

                    <div className="relative mt-2 mb-5">

                        <input

                            type={mostrarNueva ? "text" : "password"}

                            className={`w-full border rounded-xl p-3 pr-12 ${errores.passwordNueva ? "border-red-500" : "border-gray-300"}`}

                            value={passwordNueva}

                            onChange={(e) =>
                                manejarCambio("passwordNueva", e.target.value)
                            }

                            onBlur={(e) =>
                                manejarCambio("passwordNueva", e.target.value)
                            }

                        />

                        <button

                            type="button"

                            onClick={() =>
                                setMostrarNueva(!mostrarNueva)
                            }

                            className="absolute right-3 top-3"

                        >

                            {

                                mostrarNueva ?

                                <EyeOff size={22}/> :

                                <Eye size={22}/>

                            }

                        </button>

                    </div>
                    {errores.passwordNueva ? <p className="text-red-600 text-sm -mt-2.5 mb-3">{errores.passwordNueva}</p> : null}

                    {/* CONFIRMAR */}

                    <label className="font-semibold">

                        Confirmar contraseña

                    </label>

                    <div className="relative mt-2">

                        <input

                            type={mostrarConfirmar ? "text" : "password"}

                            className={`w-full border rounded-xl p-3 pr-12 ${errores.confirmarPassword ? "border-red-500" : "border-gray-300"}`}

                            value={confirmarPassword}

                            onChange={(e) =>
                                manejarCambio("confirmarPassword", e.target.value)
                            }

                            onBlur={(e) =>
                                manejarCambio("confirmarPassword", e.target.value)
                            }

                        />

                        <button

                            type="button"

                            onClick={() =>
                                setMostrarConfirmar(!mostrarConfirmar)
                            }

                            className="absolute right-3 top-3"

                        >

                            {

                                mostrarConfirmar ?

                                <EyeOff size={22}/> :

                                <Eye size={22}/>

                            }

                        </button>

                    </div>
                    {errores.confirmarPassword ? <p className="text-red-600 text-sm mt-2">{errores.confirmarPassword}</p> : null}

                    <button

                        onClick={cambiarPassword}

                        disabled={loading}

                        className="mt-8 w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl text-lg font-semibold transition"

                    >

                        {

                            loading ?

                            "Guardando..." :

                            "Guardar cambios"

                        }

                    </button>

                </div>

            </div>

        </div>

    );

}

export default ChangePassword;