import {
    Calendar,
    Clock,
    Droplets,
    GraduationCap,
    ChevronRight,
    CircleCheck,
    CircleX,
    TriangleAlert,
    Server
} from "lucide-react";

function estiloEstado(estado) {
    if (estado === "COMPLETADA") return { icono: CircleCheck, color: "text-green-600" };
    if (estado === "CANCELADA" || estado === "INTERRUMPIDA") return { icono: TriangleAlert, color: "text-yellow-600" };
    return { icono: CircleX, color: "text-red-600" };
}

function HistorialCard({ registro, onClick }) {

    const { icono: IconoEstado, color: colorEstado } = estiloEstado(registro.estado);

    return (

        <div
            onClick={() => onClick(registro)}
            className="
                bg-white
                rounded-3xl
                shadow-md
                p-5
                mb-4
                cursor-pointer
                active:scale-95
                transition
            "
        >

            <div className="flex justify-between items-start">

                <div>

                    <h2 className="text-xl font-bold text-gray-800">

                        {registro.nombreUsuario}

                    </h2>

                    <div className="flex items-center mt-2 text-gray-500">

                        <GraduationCap
                            size={18}
                            className="mr-2"
                        />

                        {registro.matriculaUsuario}

                    </div>

                </div>

                <ChevronRight className="text-gray-400"/>

            </div>

            <div className="grid grid-cols-2 gap-4 mt-5">

                <div className="flex items-center">

                    <Droplets
                        size={18}
                        className="text-cyan-600 mr-2"
                    />

                    <span>

                        Solicitado: {registro.litrosSolicitados} L

                    </span>

                </div>

                <div className="flex items-center">

                    <Droplets
                        size={18}
                        className="text-blue-600 mr-2"
                    />

                    <span>

                        Real: {registro.litrosReales ?? "-"} L

                    </span>

                </div>

                <div className="flex items-center">

                    <IconoEstado
                        size={18}
                        className={`${colorEstado} mr-2`}
                    />

                    <span className={`font-semibold ${colorEstado}`}>

                        {registro.estado}

                    </span>

                </div>

                <div className="flex items-center">

                    <Server
                        size={18}
                        className="text-gray-500 mr-2"
                    />

                    <span>

                        Dispensador UTSEM

                    </span>

                </div>

                <div className="flex items-center">

                    <Calendar
                        size={18}
                        className="text-blue-600 mr-2"
                    />

                    <span>

                        {registro.fecha}

                    </span>

                </div>

                <div className="flex items-center">

                    <Clock
                        size={18}
                        className="text-orange-500 mr-2"
                    />

                    <span>

                        {registro.hora}

                    </span>

                </div>

            </div>

        </div>

    );

}

export default HistorialCard;