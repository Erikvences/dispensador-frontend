import HeaderAdmin from "../../components/admin/HeaderAdmin";
import InfoCard from "../../components/admin/InfoCard";
import BottomNavAdmin from "../../components/admin/BottomNavAdmin";
import { useState } from "react";
import SideMenuAdmin from "../../components/admin/SideMenuAdmin";
import NotificationBell from "../../components/admin/NotificationBell";
import MantenimientoPreventivoReal from "../../components/admin/MantenimientoPreventivoReal";
import PrediccionConsumoCard from "../../components/admin/PrediccionConsumoCard";

import { useEffect } from "react";
import adminService from "../../services/adminService";

import {
    Droplets,
    Activity,
    Users,
    Bell
} from "lucide-react";

function DashboardAdmin() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [dashboard, setDashboard] = useState(null);

    const cargarDashboard = async () => {

        try {

            const response = await adminService.dashboard();

            setDashboard(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    useEffect(() => {

        // llamar de forma asíncrona para evitar setState sincronizado en el efecto
        setTimeout(() => cargarDashboard(), 0);

        const intervalo = setInterval(() => {

            cargarDashboard();

        }, 5000);

        return () => clearInterval(intervalo);

    }, []);

if (!dashboard) {

    return (

        <div className="min-h-screen flex justify-center items-center">

            Cargando...

        </div>

    );

}

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100">

            <HeaderAdmin />

            <NotificationBell />

<SideMenuAdmin
    open={menuOpen}
    onClose={() => setMenuOpen(false)}
/>

            <div className="px-5 py-6">

                <div className="grid grid-cols-2 gap-4">

                    <InfoCard
    icon={<Droplets size={28} className="text-blue-600"/>}
    titulo="Tanque"
    valor={`${dashboard.volumenActual} L / ${dashboard.capacidadTanque} L`}
    color="bg-blue-100"
/>

                    <InfoCard
    icon={<Activity size={28} className="text-green-600"/>}
    titulo="Estado"
    valor={dashboard.estadoDispensador}
    color="bg-green-100"
/>

                    <InfoCard
    icon={<Users size={28} className="text-violet-600"/>}
    titulo="Usuarios"
    valor={dashboard.totalUsuarios}
    color="bg-violet-100"
/>

                    <InfoCard
    icon={<Bell size={28} className="text-red-600"/>}
    titulo="Alertas"
    valor={dashboard.alertas}
    color="bg-red-100"
/>

<InfoCard
    icon={<Droplets size={28} className="text-indigo-600"/>}
    titulo="Llenados hoy"
    valor={dashboard.llenadosHoy}
    color="bg-indigo-100"
/>



    <InfoCard
        icon={<Droplets size={28} className="text-cyan-600"/>}
        titulo="Consumo de hoy"
        valor={`${dashboard.litrosHoy} L`}
        color="bg-cyan-100"
    />



                </div>


                <div className="mt-6">


                </div>

                <div className="mt-6 bg-white rounded-3xl shadow-md p-5">

    <h2 className="text-lg font-bold text-gray-800 mb-4">

        Última actividad

    </h2>

    <div className="space-y-4">

        <div className="flex items-center">

            <div className="w-3 h-3 rounded-full bg-green-500 mr-3"/>

            <div>

                <p className="font-medium">

    {dashboard.ultimaActividad
        ? `${dashboard.ultimaActividad.nombreUsuario} realizó una recarga de ${dashboard.ultimaActividad.litros} L`
        : "Sin actividad reciente"}

</p>

<span className="text-sm text-gray-500">

    {dashboard.ultimaActividad
        ? `${dashboard.ultimaActividad.fecha} ${dashboard.ultimaActividad.hora}`
        : ""}

</span>

            </div>

        </div>

        <div className="flex items-center">

            <div className="w-3 h-3 rounded-full bg-blue-500 mr-3"/>

            <div>

                <p className="font-medium">

    Tanque actualizado

</p>

<span className="text-sm text-gray-500">

    {dashboard.fechaActualizacion}

</span>

            </div>

        </div>

    </div>

</div>
<MantenimientoPreventivoReal />

<PrediccionConsumoCard />

<div className="pb-24"></div>
            </div>

            <BottomNavAdmin onMenuClick={() => setMenuOpen(true)} />

        </div>

    );

}

export default DashboardAdmin;