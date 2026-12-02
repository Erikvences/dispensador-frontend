import {
    Droplets,
    QrCode,
    User,
    LogOut,
    CircleCheckBig,
    TriangleAlert,
    MapPin,
    Ban,
    UserCheck,
    CalendarDays,
    Hash,
    ChevronRight,
    History,
    AlertCircle
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import NotificationBellUser from "../../components/user/NotificationBellUser";
import consumoService from "../../services/consumoService";

function Dashboard() {

    const navigate = useNavigate();

    const nombre = localStorage.getItem("nombre");
    const clvUsuario = localStorage.getItem("clvUsuario");
    const rol = localStorage.getItem("rol");

    // Detección correcta: el rol es "ROL003" (no contiene la palabra "visitante")
    const esVisitante = rol === "ROL003";

    const [tieneQR, setTieneQR] = useState(false);
    const [dispensador, setDispensador] = useState(null);
    const [autorizacionVisitanteUsada, setAutorizacionVisitanteUsada] = useState(false);
    const [cargandoAutorizacion, setCargandoAutorizacion] = useState(esVisitante);
    const [bloqueado, setBloqueado] = useState(false);
    const [consumo, setConsumo] = useState([]);
    const [cargandoConsumo, setCargandoConsumo] = useState(true);
    const timeoutRef = useRef(null);

    const fecha = new Date().toLocaleDateString("es-MX", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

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
            // Valores por defecto si falla
            setConsumo([
                { titulo: "Litros consumidos", valor: "0 L", icono: Droplets },
                { titulo: "Dispensaciones", valor: "0", icono: Hash },
                { titulo: "Última dispensación", valor: "N/A", icono: CalendarDays }
            ]);
        } finally {
            setCargandoConsumo(false);
        }
    }

    async function cargarEstadoBloqueo() {
        try {
            const response = await consumoService.getBloqueoVigente(clvUsuario);
            setBloqueado(response.data?.estado === "VIGENTE");
        } catch (error) {
            console.error("Error verificando bloqueo:", error);
            setBloqueado(false);
        }
    }

    async function verificarSesion() {

        try {

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/sesionqr/activa/${clvUsuario}`
            );

            // Si no hay contenido (204)
            if (!response.data) {

                setTieneQR(false);
                return;

            }

            setTieneQR(true);

            const fechaExpiracion = new Date(response.data.fechaExpiracion);

            const tiempoRestante =
                fechaExpiracion.getTime() - Date.now();

            if (timeoutRef.current) {

                clearTimeout(timeoutRef.current);

            }

            if (tiempoRestante > 0) {

                timeoutRef.current = setTimeout(() => {

                    setTieneQR(false);

                }, tiempoRestante);

            }

        } catch {

            setTieneQR(false);

        }

    }

    async function irAlQR() {

        // Si es visitante y ya consumió su autorización, no puede generar otro QR
        if (esVisitante && autorizacionVisitanteUsada) {
            return;
        }

        const rutaNuevaSesion = esVisitante ? "/visitor-info" : "/select-quantity";

        try {

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/sesionqr/activa/${clvUsuario}`
            );

            if (!response.data) {

                navigate(rutaNuevaSesion);
                return;

            }

            navigate("/qr");

        } catch {

            navigate(rutaNuevaSesion);

        }

    }

    function cerrarSesion() {

        localStorage.clear();

        navigate("/login");

    }

    async function obtenerDispensador() {

        try {

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/dispensador`
            );

            setDispensador(response.data);

        } catch (error) {

            console.log(error);

        }

    }

    async function consultarAutorizacionVisitante() {

        if (!esVisitante) {
            setCargandoAutorizacion(false);
            return;
        }

        try {

            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/sesionqr/autorización-visitante/${clvUsuario}`
            );

            setAutorizacionVisitanteUsada(response.data.utilizada);

        } catch (error) {

            console.error("Error consultando autorización:", error);

        } finally {

            setCargandoAutorizacion(false);

        }

    }

    useEffect(() => {

        // eslint-disable-next-line react-hooks/set-state-in-effect
        verificarSesion();

        obtenerDispensador();
        cargarConsumo();
        cargarEstadoBloqueo();

        if (esVisitante) {
            consultarAutorizacionVisitante();
        } else {
            setCargandoAutorizacion(false);
        }

        return () => {

            if (timeoutRef.current) {

                clearTimeout(timeoutRef.current);

            }

        };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const porcentaje = dispensador && dispensador.capacidadLitros
        ? Math.round((dispensador.volumenActual / dispensador.capacidadLitros) * 100)
        : 0;

    const nivelBajo = !!dispensador && porcentaje <= 20;

    const estadoTexto = String(dispensador?.estado ?? "").toLowerCase();
    const estadoAdvertencia = nivelBajo
        || estadoTexto.includes("bajo")
        || estadoTexto.includes("mantenimiento");

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-white pb-10">

            <NotificationBellUser />

            <div className="max-w-2xl mx-auto px-5 pt-6 space-y-5">

                {/* Encabezado */}

                <header className="flex items-center gap-4">

                    <img
                        src="/logo-utsem.png"
                        alt="Logo UTSEM"
                        className="h-14 w-14 rounded-full object-cover shadow-md border border-green-100"
                    />

                    <div className="min-w-0">

                        <h1 className="text-2xl font-bold text-slate-800">

                            Dispensador UTSEM

                        </h1>

                        <p className="text-slate-600">

                            Hola, <strong>{nombre}</strong>

                        </p>

                        <p className="text-xs text-slate-400 capitalize">

                            {fecha}

                        </p>

                    </div>

                </header>

                {esVisitante && (

                    <>
                        <section className="bg-white rounded-3xl shadow-md border border-green-100 p-5 flex items-center gap-4">

                            <div className="w-12 h-12 shrink-0 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                                <UserCheck size={24} />
                            </div>

                            <div>
                                <h2 className="font-semibold text-slate-800">Visitante</h2>
                                {autorizacionVisitanteUsada ? (
                                    <p className="text-sm text-green-600 font-medium">✓ Autorización utilizada</p>
                                ) : (
                                    <p className="text-sm text-slate-500">Autorización de una sesión</p>
                                )}
                            </div>

                        </section>

                        {autorizacionVisitanteUsada && (
                            <div className="bg-green-50 border border-green-200 rounded-3xl p-6 flex gap-4">
                                <CircleCheckBig className="text-green-600 shrink-0 mt-1" size={24} />
                                <div>
                                    <h3 className="font-bold text-green-800">Dispensación completada</h3>
                                    <p className="text-green-700 text-sm mt-1">
                                        Ya completaste la dispensación autorizada durante tu visita. Tu visita ha sido registrada correctamente.
                                    </p>
                                </div>
                            </div>
                        )}
                    </>

                )}

                {/* Estado del dispensador */}

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <h2 className="text-lg font-semibold text-slate-800">

                        Estado del dispensador

                    </h2>

                    <div className="mt-4 flex items-center gap-4">

                        <div className={`w-14 h-14 shrink-0 rounded-full flex items-center justify-center ${estadoAdvertencia ? "bg-yellow-100 text-yellow-600" : "bg-green-100 text-green-700"}`}>
                            {estadoAdvertencia ? <TriangleAlert size={28} /> : <CircleCheckBig size={28} />}
                        </div>

                        <div className="min-w-0">

                            <p className="text-xl font-bold text-slate-800">

                                {dispensador?.estado ?? "--"}

                            </p>

                            <p className="text-slate-500">

                                {dispensador?.nombre ?? "Dispensador UTSEM"}

                            </p>

                            <p className="text-sm text-slate-400 mt-1 flex items-center gap-1">

                                <MapPin size={14} />

                                {dispensador?.ubicacion}

                            </p>

                        </div>

                    </div>

                </section>

                {/* Nivel del tanque */}

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <div className="flex items-center justify-between">

                        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">

                            <Droplets size={22} className="text-green-700" />

                            Nivel del tanque

                        </h2>

                        <span className={`font-bold ${nivelBajo ? "text-yellow-600" : "text-green-700"}`}>

                            {porcentaje}% disponible

                        </span>

                    </div>

                    <div className="w-full bg-gray-100 rounded-full h-4 mt-5 overflow-hidden">

                        <div
                            className={`h-4 rounded-full transition-all ${nivelBajo ? "bg-yellow-400" : "bg-green-600"}`}
                            style={{ width: `${porcentaje}%` }}
                        />

                    </div>

                    <p className="text-sm text-slate-500 mt-3">

                        {dispensador?.volumenActual ?? "--"} / {dispensador?.capacidadLitros ?? "--"} L

                    </p>

                    {nivelBajo && (

                        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-yellow-50 text-yellow-700 p-3 text-sm font-medium">

                            <TriangleAlert size={18} />

                            Nivel de agua bajo

                        </div>

                    )}

                    <p className="text-xs text-slate-400 mt-3">

                        Última actualización:{" "}

                        {dispensador?.fechaActualizacion
                            ? new Date(dispensador.fechaActualizacion).toLocaleString()
                            : "--"}

                    </p>

                </section>

                {/* Estado de mi QR */}

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <h2 className="text-lg font-semibold text-slate-800">

                        {tieneQR ? "Código QR activo" : "Estado de mi código QR"}

                    </h2>

                    {tieneQR ? (

                        <div className="mt-4 rounded-2xl bg-green-50 text-green-700 p-4 flex items-center gap-3">

                            <CircleCheckBig size={24} />

                            <p className="font-semibold">Ya tienes un código QR activo.</p>

                        </div>

                    ) : esVisitante && autorizacionVisitanteUsada ? (

                        <div className="mt-4 rounded-2xl bg-blue-50 text-blue-700 p-4 flex items-center gap-3">

                            <AlertCircle size={24} className="shrink-0" />

                            <div>
                                <p className="font-semibold">Sesión de visitante utilizada</p>
                                <p className="text-sm">Ya no puedes generar otro código QR. Tu dispensación autorizada ya fue completada.</p>
                            </div>

                        </div>

                    ) : (

                        <div className="mt-4">

                            <p className="font-semibold text-slate-700">

                                Aún no tienes un código QR activo.

                            </p>

                            <p className="text-sm text-slate-500 mt-1">

                                Genera un código para autorizar una nueva dispensación.

                            </p>

                        </div>

                    )}

                    <button

                        onClick={irAlQR}

                        disabled={bloqueado || (esVisitante && autorizacionVisitanteUsada)}

                        className="mt-5 w-full bg-green-700 hover:bg-green-800 active:scale-[0.99] transition rounded-3xl p-6 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"

                    >

                        <div className="flex justify-center items-center gap-3">

                            <QrCode size={30} />

                            <span className="text-xl font-bold">

                                {tieneQR ? "Ver mi QR" : "Generar QR"}

                            </span>

                        </div>

                        <p className="text-green-100 mt-2 text-sm">

                            {tieneQR
                                ? "Continúa con tu sesión actual."
                                : "Autorizar una nueva dispensación"}

                        </p>

                    </button>

                </section>

                {/* Mi consumo */}
{/*
                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <h2 className="text-lg font-semibold text-slate-800">Mi consumo</h2>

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

                </section>*/}

                {/* Estado de mi cuenta */}

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <h2 className="text-lg font-semibold text-slate-800">Estado de mi cuenta</h2>

                    {bloqueado ? (

                        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-red-50 text-red-600 p-4">

                            <Ban size={24} className="shrink-0" />

                            <div>
                                <p className="font-semibold">Cuenta bloqueada</p>
                                <p className="text-sm">Tu cuenta se encuentra temporalmente bloqueada.</p>
                            </div>

                        </div>

                    ) : esVisitante && autorizacionVisitanteUsada ? (

                        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-blue-50 text-blue-700 p-4">

                            <CircleCheckBig size={24} className="shrink-0" />

                            <div>
                                <p className="font-semibold">Sesión de visitante completada</p>
                                <p className="text-sm">Tu dispensación autorizada ya fue utilizada. Gracias por visitarnos.</p>
                            </div>

                        </div>

                    ) : (

                        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-green-50 text-green-700 p-4">

                            <CircleCheckBig size={24} className="shrink-0" />

                            <div>
                                <p className="font-semibold">Cuenta activa</p>
                                <p className="text-sm">Puedes utilizar el dispensador.</p>
                            </div>

                        </div>

                    )}

                </section>

                {/* Acciones */}

                <button

                    onClick={() => navigate("/historial")}

                    className="w-full bg-white rounded-3xl shadow-md border border-green-100 p-5 hover:bg-green-50 transition flex items-center justify-between"

                >

                    <span className="flex items-center gap-3 font-semibold text-slate-700">

                        <History size={24} className="text-green-700" />

                        Consultar cantidad de agua dispensada

                    </span>

                    <ChevronRight size={18} className="text-slate-400" />

                </button>

                <div className="grid grid-cols-2 gap-4">

                    <button

                        onClick={() => navigate("/profile")}

                        className="bg-white rounded-3xl shadow-md border border-green-100 p-5 hover:bg-green-50 transition flex items-center justify-between"

                    >

                        <span className="flex items-center gap-3 font-semibold text-slate-700">

                            <User size={24} className="text-green-700" />

                            Perfil

                        </span>

                        <ChevronRight size={18} className="text-slate-400" />

                    </button>

                    <button

                        onClick={cerrarSesion}

                        className="bg-white rounded-3xl shadow-md border border-red-100 p-5 hover:bg-red-50 transition flex items-center gap-3 font-semibold text-red-600"

                    >

                        <LogOut size={24} />

                        Cerrar sesión

                    </button>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;
