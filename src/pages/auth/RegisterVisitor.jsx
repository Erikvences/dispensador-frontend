
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
    CircleCheckBig,
    Eye,
    EyeOff,
    Info,
    LogIn,
    UserPlus,
    UserRound
} from "lucide-react";

import {
    normalizarTexto,
    validarNombre,
    validarApellidoMaterno,
    validarContrasena,
    obtenerMensajeError
} from "../../utils/validaciones";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBase = "w-full border rounded-2xl p-3 mt-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-300";

function RegisterVisitor() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        nombre: "",
        apellidoPaterno: "",
        apellidoMaterno: "",
        correo: "",
        password: "",
        confirmar: ""
    });

    const [errores, setErrores] = useState({});
    const [verPassword, setVerPassword] = useState(false);
    const [cargando, setCargando] = useState(false);

    function cambiar(campo, valor) {
        setForm({ ...form, [campo]: valor });
        setErrores((prev) => ({ ...prev, [campo]: "" }));
    }

    function validar() {

        const siguiente = {};

        const nombreError = validarNombre(form.nombre);
        const apePatError = validarNombre(form.apellidoPaterno);
        const apeMatError = validarApellidoMaterno(form.apellidoMaterno);
        const passError = validarContrasena(form.password);

        if (nombreError) siguiente.nombre = nombreError;
        if (apePatError) siguiente.apellidoPaterno = apePatError;
        if (apeMatError) siguiente.apellidoMaterno = apeMatError;

        if (!emailRegex.test(normalizarTexto(form.correo))) {
            siguiente.correo = "Ingresa un correo electrónico válido.";
        }

        if (passError) siguiente.password = passError;

        if (form.confirmar !== form.password) {
            siguiente.confirmar = "Las contraseñas no coinciden.";
        }

        setErrores(siguiente);

        return Object.keys(siguiente).length === 0;
    }

    async function crearCuenta() {

        if (cargando) return;

        if (!validar()) return;

        setCargando(true);

        try {

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/usuarios/registro-visitante`,
                {
                    nombreusu: normalizarTexto(form.nombre),
                    apepatusu: normalizarTexto(form.apellidoPaterno),
                    apematusu: normalizarTexto(form.apellidoMaterno),
                    correo: normalizarTexto(form.correo).toLowerCase(),
                    contrasenausu: form.password
                }
            );

            if (response.data.success) {
                navigate("/verificar-correo", {
                    state: {
                        correo: normalizarTexto(form.correo).toLowerCase(),
                        codigoEnviado: true
                    }
                });
            } else {
                alert(response.data.mensaje || "No fue posible crear la cuenta.");
            }

        } catch (error) {

            alert(
                obtenerMensajeError(
                    error,
                    "No fue posible registrar la cuenta. Inténtalo nuevamente."
                )
            );

        } finally {

            setCargando(false);

        }
    }

    const campos = [
        { id: "nombre", etiqueta: "Nombre", tipo: "text" },
        { id: "apellidoPaterno", etiqueta: "Apellido paterno", tipo: "text" },
        { id: "apellidoMaterno", etiqueta: "Apellido materno", tipo: "text" },
        { id: "correo", etiqueta: "Correo electrónico", tipo: "email" }
    ];

    const camposPassword = [
        { id: "password", etiqueta: "Contraseña" },
        { id: "confirmar", etiqueta: "Confirmar contraseña" }
    ];

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-white pb-10">

            <div className="max-w-2xl mx-auto px-5 pt-6 space-y-5">

                <header className="flex items-start gap-4">

                    <div className="w-14 h-14 shrink-0 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                        <UserRound size={28} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Crear cuenta de visitante
                        </h1>

                        <p className="text-sm text-slate-500 mt-1">
                            Regístrate para utilizar el dispensador durante tu visita.
                        </p>
                    </div>

                </header>

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <div className="space-y-4">

                        {campos.map(({ id, etiqueta, tipo }) => (

                            <div key={id}>

                                <label className="text-sm font-medium text-slate-600">
                                    {etiqueta}
                                </label>

                                <input
                                    type={tipo}
                                    autoComplete={id === "correo" ? "email" : "off"}
                                    className={`${inputBase} ${errores[id] ? "border-red-500" : "border-gray-200"}`}
                                    value={form[id]}
                                    onChange={(e) => cambiar(id, e.target.value)}
                                />

                                {errores[id] ? (
                                    <p className="text-red-600 text-sm mt-1">
                                        {errores[id]}
                                    </p>
                                ) : null}

                            </div>

                        ))}

                        {camposPassword.map(({ id, etiqueta }) => (

                            <div key={id}>

                                <label className="text-sm font-medium text-slate-600">
                                    {etiqueta}
                                </label>

                                <div className="relative">

                                    <input
                                        type={verPassword ? "text" : "password"}
                                        autoComplete={id === "password" ? "new-password" : "off"}
                                        className={`${inputBase} pr-12 ${errores[id] ? "border-red-500" : "border-gray-200"}`}
                                        value={form[id]}
                                        onChange={(e) => cambiar(id, e.target.value)}
                                    />

                                    {id === "password" && (
                                        <button
                                            type="button"
                                            onClick={() => setVerPassword(!verPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 mt-1 text-slate-400"
                                            aria-label={verPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                                        >
                                            {verPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    )}

                                </div>

                                {errores[id] ? (
                                    <p className="text-red-600 text-sm mt-1">
                                        {errores[id]}
                                    </p>
                                ) : null}

                            </div>

                        ))}

                    </div>

                </section>

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <h2 className="flex items-center gap-2 font-semibold text-slate-800">
                        <Info size={20} className="text-green-700" />
                        Autorización de visitante
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Las cuentas de visitante pueden realizar un llenado de agua cada 24 horas.
                    </p>

                    <div className="mt-4 flex items-center gap-2 rounded-2xl bg-green-50 text-green-700 p-3 font-semibold">
                        <CircleCheckBig size={20} />
                        1 llenado disponible
                    </div>

                    <p className="text-sm text-slate-400 mt-3">
                        Después de completar el llenado, podrás iniciar sesión de nuevo pasadas 24 horas.
                    </p>

                </section>

                <button
                    onClick={crearCuenta}
                    disabled={cargando}
                    className="w-full bg-green-700 hover:bg-green-800 active:scale-[0.99] transition rounded-3xl py-5 text-white shadow-lg flex justify-center items-center gap-3 text-lg font-bold disabled:opacity-60"
                >
                    <UserPlus size={22} />
                    {cargando ? "Creando cuenta..." : "Crear cuenta"}
                </button>

                <div className="text-center pt-2">

                    <p className="text-slate-500">
                        ¿Ya tienes una cuenta?
                    </p>

                    <button
                        onClick={() => navigate("/login")}
                        className="mt-3 w-full bg-white hover:bg-green-50 transition rounded-3xl py-4 border border-green-100 shadow-sm text-green-700 flex justify-center items-center gap-3 font-semibold"
                    >
                        <LogIn size={20} />
                        Iniciar sesión
                    </button>

                </div>

            </div>

        </div>

    );
}

export default RegisterVisitor;
