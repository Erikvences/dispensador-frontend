import { useLocation, useNavigate } from "react-router-dom";
import {
    House,
    Users,
    Droplets,
    Bell,
    BarChart3,
    LogOut,
    X,
    Clock,
    UserCircle2,
    AlertTriangle
} from "lucide-react";

function SideMenuAdmin({ open, onClose }) {
    const location = useLocation();

    const navigate = useNavigate();

    const nombre = localStorage.getItem("nombre");

    const cerrarSesion = () => {

        localStorage.clear();

        onClose();

        navigate("/");

    };

    const irA = (ruta) => {

        navigate(ruta);

        onClose();

    };

    return (

        <>

            {open && (

                <div
                    className="fixed inset-0 bg-black/40 z-40"
                    onClick={onClose}
                />

            )}

            <div
                className={`
                    fixed
                    top-0
                    left-0
                    h-full
                    w-72
                    bg-white
                    shadow-xl
                    z-50
                    transition-transform
                    duration-300
                    ${
                        open
                            ? "translate-x-0"
                            : "-translate-x-full"
                    }
                `}
            >

                <div className="bg-green-700 text-white p-6">

                    <div className="flex justify-between">

                        <div>

                            <div className="w-16 h-16 rounded-full bg-white text-green-700 flex items-center justify-center text-3xl font-bold">

                                {nombre?.charAt(0)}

                            </div>

                            <h2 className="mt-4 text-xl font-bold">

                                {nombre}

                            </h2>

                            <p className="text-green-100">

                                Administrador

                            </p>

                        </div>

                        <button onClick={onClose} >

                            <X/>

                        </button>

                    </div>

                </div>

                <div className="p-4 space-y-2">

                    <button
    onClick={() => irA("/admin/dashboard")}
    className={`
        w-full
        flex
        items-center
        gap-4
        p-3
        rounded-xl
        transition-all
        duration-300

        ${
            location.pathname === "/admin/dashboard"
                ? "bg-green-100 text-green-700 font-semibold"
                : "hover:bg-green-50 text-gray-700"
        }
    `}
>

    <House/>

    Inicio

</button>

                   <button
    onClick={() => irA("/admin/usuarios")}
    className={`
        w-full
        flex
        items-center
        gap-4
        p-3
        rounded-xl
        transition-all
        duration-300

        ${
            location.pathname === "/admin/usuarios"
                ? "bg-green-100 text-green-700 font-semibold"
                : "hover:bg-green-50 text-gray-700"
        }
    `}
>

    <Users/>

    Usuarios

</button>

                    <button
                        onClick={() => irA("/admin/dispensador")}
                        className={`
        w-full
        flex
        items-center
        gap-4
        p-3
        rounded-xl
        transition-all
        duration-300

        ${
            location.pathname === "/admin/dispensador"
                ? "bg-green-100 text-green-700 font-semibold"
                : "hover:bg-green-50 text-gray-700"
        }
    `}
                    >

                        <Droplets/>

                        Dispensador

                    </button>

                    <button
                        onClick={() => irA("/admin/alertas")}
                        className={`
        w-full
        flex
        items-center
        gap-4
        p-3
        rounded-xl
        transition-all
        duration-300

        ${
            location.pathname === "/admin/alertas"
                ? "bg-green-100 text-green-700 font-semibold"
                : "hover:bg-green-50 text-gray-700"
        }
    `}
                    >

                        <Bell/>

                        Alertas

                    </button>

                    <button
                        onClick={() => irA("/admin/incidencias")}
                        className={`
        w-full
        flex
        items-center
        gap-4
        p-3
        rounded-xl
        transition-all
        duration-300

        ${
            location.pathname === "/admin/incidencias"
                ? "bg-green-100 text-green-700 font-semibold"
                : "hover:bg-green-50 text-gray-700"
        }
    `}
                    >

                        <AlertTriangle/>

                        Incidencias

                    </button>

                    <button
                        onClick={() => irA("/admin/reportes")}
                        className={`
        w-full
        flex
        items-center
        gap-4
        p-3
        rounded-xl
        transition-all
        duration-300

        ${
            location.pathname === "/admin/reportes"
                ? "bg-green-100 text-green-700 font-semibold"
                : "hover:bg-green-50 text-gray-700"
        }
    `}
                    >

                        <BarChart3/>

                        Reportes

                    </button>

<button
                        onClick={() => irA("/admin/historial")}
                        className={`
        w-full
        flex
        items-center
        gap-4
        p-3
        rounded-xl
        transition-all
        duration-300

        ${
            location.pathname === "/admin/historial"
                ? "bg-green-100 text-green-700 font-semibold"
                : "hover:bg-green-50 text-gray-700"
        }
    `}
                    >

                        <Clock/>

                        Historial de Consumo

                    </button>

                    <button
                        onClick={() => irA("/admin/profile")}
                        className={`
        w-full
        flex
        items-center
        gap-4
        p-3
        rounded-xl
        transition-all
        duration-300

        ${
            location.pathname === "/admin/profile"
                ? "bg-green-100 text-green-700 font-semibold"
                : "hover:bg-green-50 text-gray-700"
        }
    `}
                    >

                        <UserCircle2/>

                        Mi perfil

                    </button>

                    <hr className="my-4"/>

                    <button
                        className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100"
                    >

                      

                    </button>

                    <button
                        onClick={cerrarSesion}
                        className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-red-100 text-red-600"
                    >

                        <LogOut/>

                        Cerrar sesión

                    </button>

                </div>

            </div>

        </>

    );

}

export default SideMenuAdmin;