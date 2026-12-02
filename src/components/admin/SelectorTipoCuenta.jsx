import { X, User, Shield, UserPlus } from "lucide-react";

const opciones = [
    {
        tipo: "USUARIO",
        titulo: "Usuario",
        descripcion: "Usuario institucional",
        icono: <User size={24} className="text-green-700" />
    },
    {
        tipo: "ADMINISTRADOR",
        titulo: "Administrador",
        descripcion: "Acceso administrativo",
        icono: <Shield size={24} className="text-green-700" />
    },
    {
        tipo: "VISITANTE",
        titulo: "Visitante",
        descripcion: "Acceso de una sesión",
        icono: <UserPlus size={24} className="text-green-700" />
    }
];

function SelectorTipoCuenta({ abierto, onClose, onSeleccionar }) {

    if (!abierto) return null;

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white rounded-3xl shadow-xl w-[95%] max-w-lg p-6">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold">

                        Tipo de cuenta

                    </h2>

                    <button onClick={onClose}>

                        <X />

                    </button>

                </div>

                <div className="space-y-4">

                    {opciones.map((opcion) => (

                        <button
                            key={opcion.tipo}
                            onClick={() => onSeleccionar(opcion.tipo)}
                            className="
                                w-full
                                flex
                                items-center
                                text-left
                                bg-white
                                rounded-3xl
                                shadow-md
                                p-5
                                border
                                border-transparent
                                hover:border-green-600
                                hover:shadow-xl
                                transition
                            "
                        >

                            <div
                                className="
                                    w-14
                                    h-14
                                    rounded-full
                                    bg-green-100
                                    flex
                                    items-center
                                    justify-center
                                    mr-4
                                    shrink-0
                                "
                            >

                                {opcion.icono}

                            </div>

                            <div>

                                <h3 className="font-bold text-lg">

                                    {opcion.titulo}

                                </h3>

                                <p className="text-gray-500 text-sm">

                                    {opcion.descripcion}

                                </p>

                            </div>

                        </button>

                    ))}

                </div>

            </div>

        </div>

    );

}

export default SelectorTipoCuenta;
