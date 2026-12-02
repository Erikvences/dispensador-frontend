import { Navigate, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    CircleCheckBig,
    Droplets,
    Info,
    UserRound
} from "lucide-react";

function VisitorInfo() {

    const navigate = useNavigate();

    const rol = localStorage.getItem("rol");
    // Detección correcta: comparar con "ROL003"
    const esVisitante = rol === "ROL003";

    // Solo los visitantes ven esta pantalla informativa
    if (!esVisitante) {

        return <Navigate to="/select-quantity" replace />;

    }

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-white pb-10">

            <div className="max-w-2xl mx-auto px-5 pt-6 space-y-5">

                <header className="flex items-start gap-3">

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="mt-1 p-2 rounded-2xl bg-white shadow-sm border border-green-100 text-green-700 hover:bg-green-50 transition"
                        aria-label="Regresar"
                    >
                        <ArrowLeft size={22} />
                    </button>

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Información para visitantes</h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Tu cuenta tiene una autorización especial para realizar un único llenado de agua.
                        </p>
                    </div>

                </header>

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6 text-center">

                    <div className="mx-auto w-24 h-24 rounded-full bg-green-100 flex items-center justify-center gap-1 text-green-700">
                        <UserRound size={36} />
                        <Droplets size={30} />
                    </div>

                    <h2 className="text-xl font-bold text-slate-800 mt-5">Un solo llenado</h2>

                    <p className="text-slate-500 mt-2">
                        Las cuentas de visitante tienen autorización para realizar una única sesión de dispensación durante su visita.
                    </p>

                    <div className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-green-50 text-green-700 p-4 font-semibold">
                        <CircleCheckBig size={22} />
                        1 llenado disponible
                    </div>

                </section>

                <section className="bg-white rounded-3xl shadow-md border border-green-100 p-6">

                    <h3 className="flex items-center gap-2 font-semibold text-slate-800">
                        <Droplets size={20} className="text-green-700" />
                        Importante
                    </h3>

                    <p className="text-slate-500 mt-2">
                        Después de completar tu llenado, esta autorización ya no estará disponible.
                    </p>

                    <div className="mt-4 flex items-start gap-2 rounded-2xl bg-yellow-50 text-yellow-700 p-3 text-sm font-medium">
                        <Info size={18} className="shrink-0 mt-0.5" />
                        Selecciona cuidadosamente la cantidad de agua que deseas solicitar.
                    </div>

                </section>

                <div className="space-y-3">

                    <button
                        onClick={() => navigate("/select-quantity")}
                        className="w-full bg-green-700 hover:bg-green-800 active:scale-[0.99] transition rounded-3xl py-5 text-white shadow-lg flex justify-center items-center gap-3 text-lg font-bold"
                    >
                        Continuar
                        <ArrowRight size={22} />
                    </button>

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="w-full bg-white hover:bg-green-50 transition rounded-3xl py-4 border border-green-100 shadow-sm text-green-700 flex justify-center items-center gap-3 font-semibold"
                    >
                        <ArrowLeft size={20} />
                        Regresar
                    </button>

                </div>

            </div>

        </div>

    );

}

export default VisitorInfo;
