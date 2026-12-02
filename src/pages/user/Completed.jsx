import { AlertCircle, CheckCircle } from "lucide-react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Completed() {

    const navigate = useNavigate();
    const location = useLocation();
    const cancelada = location.state?.cancelada === true;
    const completada = location.state?.completada === true;
    const retiroRepetido = cancelada && location.state?.motivo === "RETIRO_REPETIDO_BOTELLA";

    useEffect(() => {
        if (!completada) return;

        const timer = setTimeout(() => {

            navigate("/dashboard");

        }, 3000);

        return () => clearTimeout(timer);

    }, [completada, navigate]);

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100 flex items-center justify-center">

            <div className="bg-white shadow-2xl rounded-3xl p-10 w-107.5 text-center">

                {completada
                    ? <CheckCircle size={80} className="mx-auto text-green-600" />
                    : <AlertCircle size={80} className="mx-auto text-yellow-600" />}

                <h1 className={`text-3xl font-bold mt-6 ${completada ? "text-green-700" : "text-yellow-600"}`}>

                    {completada ? "¡Llenado completado!" : cancelada ? "Proceso cancelado" : "Resultado no disponible"}

                </h1>

                <p className="text-gray-600 mt-4">

                    {completada
                        ? "Tu botella fue llenada correctamente."
                        : retiroRepetido
                            ? "El proceso se canceló porque retiraste la botella por segunda vez."
                            : cancelada
                                ? "El proceso terminó sin completar el llenado."
                                : "No fue posible determinar el resultado de la sesión."}

                </p>

                <p className="text-gray-600">

                    {completada
                        ? "Gracias por utilizar el dispensador inteligente."
                        : retiroRepetido
                            ? "Se registró una incidencia. Si acumulas incidencias, un administrador podría bloquear tu cuenta."
                            : ""}

                </p>

                {completada ? (
                    <p className="text-sm text-gray-500 mt-8">Regresando al inicio...</p>
                ) : (
                    <button onClick={() => navigate("/dashboard")} className="mt-8 w-full bg-green-700 text-white py-3 rounded-xl">
                        Volver al inicio
                    </button>
                )}

            </div>

        </div>

    );

}

export default Completed;