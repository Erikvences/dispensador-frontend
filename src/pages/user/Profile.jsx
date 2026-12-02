import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    User,
    Save,
    LogOut,
    Lock,
    CircleCheckBig,
    CircleX,
    Droplets,
    Hash,
    CalendarDays
} from "lucide-react";
import axios from "axios";
import { normalizarTexto, validarApellidoMaterno, validarNombre, obtenerMensajeError } from "../../utils/validaciones";
import consumoService from "../../services/consumoService";

const inputBase = "w-full border rounded-2xl p-3 mt-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-300";
const inputReadOnly = "w-full border border-gray-200 rounded-2xl p-3 mt-2 bg-gray-50 text-gray-600";

function Profile() {

    const navigate = useNavigate();

    const clvUsuario = localStorage.getItem("clvUsuario");

    const [usuario, setUsuario] = useState({
        nombreusu: "",
        apepatusu: "",
        apematusu: "",
        matriculausu: "",
        clvRol: "",
        estadousu: ""
    });
    const [errores, setErrores] = useState({});
    const [guardando, setGuardando] = useState(false);
    const [consumo, setConsumo] = useState([]);
    const [cargandoConsumo, setCargandoConsumo] = useState(true);

    async function cargarConsumo() {
        try {
            const response = await consumoService.getConsumoResumen(clvUsuario);
            const datos = response.data;

            setConsumo([
                { 
                    titulo: "Litros consumidos", 
                    valor: `${datos.litrosTotales.toFixed(2)} L`, 
                    icono: Droplets 
                },
                { 
                    titulo: "Dispensaciones", 
                    valor: String(datos.totalDispensaciones), 
                    icono: Hash 
                },
                { 
                    titulo: "Última dispensación", 
                    valor: datos.ultimaFecha ? new Date(datos.ultimaFecha).toLocaleDateString("es-MX") : "N/A", 
                    icono: CalendarDays 
                }
            ]);
        } catch (error) {
            console.error("Error cargando consumo:", error);
            setConsumo([
                { titulo: "Litros consumidos", valor: "0 L", icono: Droplets },
                { titulo: "Dispensaciones", valor: "0", icono: Hash },
                { titulo: "Última dispensación", valor: "N/A", icono: CalendarDays }
            ]);
        } finally {
            setCargandoConsumo(false);
        }
    }

    useEffect(() => {
        const cargarUsuario = async () => {
            try {
                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/api/usuarios/${clvUsuario}`
                );

                setUsuario(response.data);
            } catch (error) {
                console.log(error);
                alert("No fue posible obtener el perfil.");
            }
        };

        cargarUsuario();
        cargarConsumo();
    }, [clvUsuario]);

    if (!usuario) {

        return (

            <div className="min-h-screen flex justify-center items-center">

                Cargando...

            </div>

        );

    }

    function validarPerfil() {
        const siguienteErrores = {};
        const nombreError = validarNombre(usuario.nombreusu);
        const apePatError = validarNombre(usuario.apepatusu);
        const apeMatError = validarApellidoMaterno(usuario.apematusu);

        if (nombreError) siguienteErrores.nombreusu = nombreError;
        if (apePatError) siguienteErrores.apepatusu = apePatError;
        if (apeMatError) siguienteErrores.apematusu = apeMatError;

        setErrores(siguienteErrores);
        return Object.keys(siguienteErrores).length === 0;
    }

    async function guardarCambios() {

        if (!validarPerfil()) return;

        try {

            setGuardando(true);

            await axios.put(

                `${import.meta.env.VITE_API_URL}/api/usuarios`,

                {
                    ...usuario,
                    nombreusu: normalizarTexto(usuario.nombreusu),
                    apepatusu: normalizarTexto(usuario.apepatusu),
                    apematusu: normalizarTexto(usuario.apematusu)
                }

            );

            alert("Perfil actualizado correctamente.");

        } catch (error) {

            alert(obtenerMensajeError(error, "No fue posible actualizar."));

        } finally {
            setGuardando(false);
        }

    }

    function cerrarSesion() {

        localStorage.clear();

        navigate("/login");

    }

    function actualizarCampo(campo, valor) {
        setUsuario({
            ...usuario,
            [campo]: valor
        });
        setErrores((prev) => ({ ...prev, [campo]: "" }));
    }

    const nombreCompleto = [usuario.nombreusu, usuario.apepatusu, usuario.apematusu]
        .filter(Boolean)
        .join(" ");

    const rolTexto = usuario.clvRol && Number.isNaN(Number(usuario.clvRol))
        ? String(usuario.clvRol)
        : "Usuario";

    const estadoTexto = String(usuario.estadousu ?? "").toLowerCase();
    const cuentaActiva = estadoTexto === ""
        || ["activo", "activa", "true", "1", "a"].includes(estadoTexto);

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-white pb-10">

            <div className="max-w-2xl mx-auto px-5 pt-6 space-y-5">

                <header className="flex items-start gap-3">

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="mt-1 p-2 rounded-2xl bg-white shadow-sm border border-green-100 text-green-700 hover:bg-green-50 transition"
                        aria-label="Volver"
                    >
                        <ArrowLeft size={22} />
                    </button>

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Mi perfil</h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Consulta y administra la información de tu cuenta.
                        </p>
                    </div>

                </header>

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6 flex items-center gap-5">

                    <div className="w-20 h-20 shrink-0 rounded-full bg-green-100 flex items-center justify-center">
                        <User size={40} className="text-green-700" />
                    </div>

                    <div className="min-w-0">
                        <h2 className="text-xl font-bold text-slate-800 wrap-break-word">
                            {nombreCompleto}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Matrícula: {usuario.matriculausu}
                        </p>
                        <span className="inline-block mt-2 text-xs font-semibold text-green-700 bg-green-100 rounded-full px-3 py-1">
                            {rolTexto}
                        </span>
                    </div>

                </section>

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <h3 className="text-lg font-semibold text-slate-800">Estado de la cuenta</h3>

                    <div className={`mt-4 flex items-center gap-3 rounded-2xl p-4 ${cuentaActiva ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                        {cuentaActiva ? <CircleCheckBig size={24} /> : <CircleX size={24} />}
                        <span className="font-semibold">
                            {cuentaActiva ? "Cuenta activa" : "Cuenta inactiva"}
                        </span>
                    </div>

                </section>

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <h3 className="text-lg font-semibold text-slate-800">Información personal</h3>

                    <div className="mt-4 space-y-4">

                        <div>
                            <label className="text-sm font-medium text-slate-600">Nombre</label>
                            <input
                                className={`${inputBase} ${errores.nombreusu ? "border-red-500" : "border-gray-200"}`}
                                value={usuario.nombreusu}
                                onChange={(e) => actualizarCampo("nombreusu", e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-600">Apellido paterno</label>
                            <input
                                className={`${inputBase} ${errores.apepatusu ? "border-red-500" : "border-gray-200"}`}
                                value={usuario.apepatusu}
                                onChange={(e) => actualizarCampo("apepatusu", e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-600">Apellido materno</label>
                            <input
                                className={`${inputBase} ${errores.apematusu ? "border-red-500" : "border-gray-200"}`}
                                value={usuario.apematusu}
                                onChange={(e) => actualizarCampo("apematusu", e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-600">Matrícula</label>
                            <input className={inputReadOnly} value={usuario.matriculausu} readOnly />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-600">Rol</label>
                            <input className={inputReadOnly} value={usuario.clvRol} readOnly />
                        </div>

                    </div>

                    <button
                        className="w-full bg-green-700 hover:bg-green-800 transition rounded-2xl text-white py-4 mt-6 flex justify-center items-center gap-3 font-semibold disabled:opacity-60"
                        onClick={guardarCambios}
                        disabled={guardando}
                    >
                        <Save size={20} />
                        {guardando ? "Guardando..." : "Guardar cambios"}
                    </button>

                    <button
                        onClick={() => navigate("/change-password")}
                        className="w-full mt-3 bg-white rounded-2xl border border-green-100 shadow-sm py-4 hover:bg-green-50 transition flex items-center justify-center gap-3 text-green-700 font-semibold"
                    >
                        <Lock size={20} />
                        Cambiar contraseña
                    </button>

                </section>

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <h3 className="text-lg font-semibold text-slate-800">Mi consumo</h3>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">

                        {consumo.map(({ titulo, valor, icono: Icono }) => (
                            <div key={titulo} className="bg-green-50 rounded-2xl p-4">
                                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-green-700">
                                    <Icono size={18} />
                                </div>
                                <p className="text-xs text-slate-500 mt-3">{titulo}</p>
                                <p className="text-xl font-bold text-slate-800 mt-1">{valor}</p>
                            </div>
                        ))}

                    </div>

                </section>

                <button
                    onClick={cerrarSesion}
                    className="w-full bg-red-600 hover:bg-red-700 transition rounded-2xl text-white py-4 flex justify-center items-center gap-3 font-semibold shadow-md"
                >
                    <LogOut size={20} />
                    Cerrar sesión
                </button>

            </div>

        </div>

    );

}

export default Profile;
