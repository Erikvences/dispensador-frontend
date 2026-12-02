import {
    Pencil,
    Trash2,
    AlertTriangle,
    CheckCircle,
    Circle,
    Lock
} from "lucide-react";

function UsuarioCard({

    usuario,
    onEditar,
    onEliminar

}) {

    const nombreCompleto =

        `${usuario.nombreusu}
        ${usuario.apepatusu}
        ${usuario.apematusu}`;

    const rol =

        usuario.esVisitante

            ? "Visitante"

            : usuario.clvRol === "ROL001"

            ? "Administrador"

            : "Usuario";

    return (

        <div
            className="
                bg-white
                rounded-3xl
                shadow-md
                p-5
                mb-4
            "
        >

            <div className="flex justify-between">

                <div className="flex">

                    <div
                        className="
                            w-14
                            h-14
                            rounded-full
                            bg-green-100
                            text-green-700
                            font-bold
                            flex
                            items-center
                            justify-center
                            text-xl
                            mr-4
                        "
                    >

                        {usuario.nombreusu.charAt(0)}

                    </div>

                    <div>

                        <h3
                            className="
                                font-bold
                                text-lg
                            "
                        >

                            {nombreCompleto}

                        </h3>

                        {usuario.matriculausu && (

                            <p
                                className="
                                    text-gray-500
                                "
                            >

                                {usuario.matriculausu}

                            </p>

                        )}

                        <span
                            className="
                                text-sm
                                text-green-700
                                font-semibold
                            "
                        >

                            {rol}

                        </span>

                        <br/>

                        <span
                            className={`
                                text-sm
                                font-semibold

                                ${
                                    usuario.estadousu==="ACTIVO"

                                    ? "text-green-600"

                                    : "text-red-600"
                                }
                            `}
                        >

                            ● {usuario.estadousu}

                        </span>

                        {usuario.esVisitante && (

                            <p
                                className={`
                                    flex
                                    items-center
                                    gap-1
                                    text-sm
                                    mt-1
                                    ${
                                        usuario.sesionesDisponibles > 0
                                        ? "text-green-600"
                                        : "text-gray-500"
                                    }
                                `}
                            >

                                {usuario.sesionesDisponibles > 0
                                    ? <CheckCircle size={14}/>
                                    : <Circle size={14}/>}

                                {usuario.sesionesDisponibles === 1
                                    ? "1 sesión disponible"
                                    : `${usuario.sesionesDisponibles} sesiones disponibles`}

                            </p>

                        )}

                        {usuario.incidencias > 0 && (

                            <p
                                className="
                                    flex
                                    items-center
                                    gap-1
                                    text-sm
                                    mt-1
                                    text-amber-600
                                "
                            >

                                <AlertTriangle size={14}/>

                                {usuario.incidencias === 1
                                    ? "1 incidencia"
                                    : `${usuario.incidencias} incidencias`}

                            </p>

                        )}

                        {usuario.bloqueadoHasta && (

                            <p
                                className="
                                    flex
                                    items-center
                                    gap-1
                                    text-xs
                                    mt-1
                                    text-gray-400
                                "
                            >

                                <Lock size={12}/>

                                Bloqueado hasta: {usuario.bloqueadoHasta}

                            </p>

                        )}

                    </div>

                </div>

                <div className="flex gap-2">

                    <button

                        onClick={()=>onEditar(usuario)}

                        className="
                            p-2
                            rounded-xl
                            hover:bg-yellow-100
                        "

                    >

                        <Pencil/>

                    </button>

                    <button

                        onClick={()=>onEliminar(usuario)}

                        className="
                            p-2
                            rounded-xl
                            hover:bg-red-100
                            text-red-600
                        "

                    >

                        <Trash2/>

                    </button>

                </div>

            </div>

        </div>

    );

}

export default UsuarioCard;