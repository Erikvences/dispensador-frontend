import {
    House,
    Users,
    Droplets,
    Bell,
    Menu
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

function BottomNavAdmin({ onMenuClick = () => {} }) {

    const navigate = useNavigate();
    const location = useLocation();

    const menus = [
        {
            nombre: "Inicio",
            ruta: "/admin/dashboard",
            icono: <House size={22}/>
        },
        {
            nombre: "Usuarios",
            ruta: "/admin/usuarios",
            icono: <Users size={22}/>
        },
        {
            nombre: "Disp.",
            ruta: "/admin/dispensador",
            icono: <Droplets size={22}/>
        },
        {
            nombre: "Alertas",
            ruta: "/admin/alertas",
            icono: <Bell size={22}/>
        },
        {
            nombre: "Menú",
            icono: <Menu size={22}/>,
            accion: "menu"
        }
    ];

    return (

        <div className="
            fixed
            bottom-0
            left-0
            w-full
            bg-white
            border-t
            shadow-lg
            flex
            justify-around
            py-2
            z-30
        ">

            {

                menus.map((item) => {

                    const activo = item.ruta ? location.pathname === item.ruta : false;

                    const manejarClick = () => {

                        if (item.accion === "menu") {

                            onMenuClick();

                            return;

                        }

                        navigate(item.ruta);

                    };

                    return (

                        <button
                            key={item.nombre}
                            onClick={manejarClick}
                            className="
                                flex
                                flex-col
                                items-center
                                transition-all
                                duration-300
                            "
                        >

                            <div
                                className={`
                                    p-2
                                    rounded-full
                                    transition-all
                                    duration-300

                                    ${
                                        activo
                                        ? "bg-green-100"
                                        : ""
                                    }
                                `}
                            >

                                <div
                                    className={`
                                        ${
                                            activo
                                            ? "text-green-700"
                                            : "text-gray-500"
                                        }
                                    `}
                                >

                                    {item.icono}

                                </div>

                            </div>

                            <span
                                className={`
                                    text-xs

                                    ${
                                        activo
                                        ? "text-green-700 font-semibold"
                                        : "text-gray-500"
                                    }
                                `}
                            >

                                {item.nombre}

                            </span>

                        </button>

                    );

                })

            }

        </div>

    );

}

export default BottomNavAdmin;