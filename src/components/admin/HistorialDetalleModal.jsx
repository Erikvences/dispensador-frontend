import {
    X,
    User,
    GraduationCap,
    Droplets,
    Clock3,
    Calendar,
    Activity,
    QrCode,
    CircleCheck
} from "lucide-react";

function HistorialModal({ abierto, registro, onClose }) {

    if (!abierto || !registro) return null;

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

    <div className="bg-white rounded-3xl shadow-2xl w-[92%] max-w-md max-h-[90vh] overflow-y-auto">

        {/* Encabezado */}

        <div className="bg-green-700 text-white rounded-t-3xl p-6 flex justify-between items-center">

            <div>

                <h2 className="text-2xl font-bold">

                    Detalle del consumo

                </h2>

                <p className="opacity-90">

                    Registro #{registro.clvRegistro}

                </p>

            </div>

            <button onClick={onClose}>

                <X size={28}/>

            </button>

        </div>

        <div className="p-6 space-y-6">

            {/* Usuario */}

            <div className="bg-slate-50 rounded-2xl p-5">

                <h3 className="font-bold text-green-700 mb-4">

                    👤 Información del usuario

                </h3>

                <Item
                    icon={<User size={20}/>}
                    titulo="Nombre"
                    valor={registro.nombreUsuario}
                />

                <Item
                    icon={<GraduationCap size={20}/>}
                    titulo="Matrícula"
                    valor={registro.matriculaUsuario}
                />

            </div>

            {/* Dispensación */}

            <div className="bg-slate-50 rounded-2xl p-5">

                <h3 className="font-bold text-green-700 mb-4">

                    💧 Dispensación

                </h3>

                <Item
                    icon={<Droplets size={20}/>}
                    titulo="Litros solicitados"
                    valor={`${registro.litrosSolicitados} L`}
                />

                <Item
                    icon={<Droplets size={20}/>}
                    titulo="Litros reales"
                    valor={`${registro.litrosReales} L`}
                />

                <Item
                    icon={<Clock3 size={20}/>}
                    titulo="Tiempo"
                    valor={`${registro.tiempoDispensacion} segundos`}
                />

                <Item
                    icon={<Activity size={20}/>}
                    titulo="Pulsos"
                    valor={registro.pulsosSensor}
                />

            </div>

            {/* Registro */}

            <div className="bg-slate-50 rounded-2xl p-5">

                <h3 className="font-bold text-green-700 mb-4">

                    📋 Registro

                </h3>

                <Item
                    icon={<QrCode size={20}/>}
                    titulo="Token QR"
                    valor={registro.tokenQR}
                />

                <Item
                    icon={<Calendar size={20}/>}
                    titulo="Fecha"
                    valor={registro.fecha}
                />

                <Item
                    icon={<Clock3 size={20}/>}
                    titulo="Hora"
                    valor={registro.hora}
                />

                <Item
                    icon={<CircleCheck size={20}/>}
                    titulo="Estado"
                    valor={registro.estado}
                />

            </div>

        </div>

    </div>

</div>

    );

}

function Item({ icon, titulo, valor }) {

    return (

        <div className="flex justify-between items-center border-b border-gray-200 py-3 last:border-none">

            <div className="flex items-center gap-3">

                <div className="text-green-700">

                    {icon}

                </div>

                <span className="text-gray-600">

                    {titulo}

                </span>

            </div>

            <span className="font-semibold text-right max-w-[180px] break-all">

                {valor}

            </span>

        </div>

    );

}

export default HistorialModal;