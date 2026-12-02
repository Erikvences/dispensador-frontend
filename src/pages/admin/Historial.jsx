import { useEffect, useState } from "react";
import { RefreshCw, Droplets, ClipboardList, CircleCheck } from "lucide-react";
import historialService from "../../services/historialService";
import BottomNavAdmin from "../../components/admin/BottomNavAdmin";
import HistorialCard from "../../components/admin/HistorialCard";
import SearchBar from "../../components/admin/SearchBar";
import HistorialModal from "../../components/admin/HistorialDetalleModal";
import SideMenuAdmin from "../../components/admin/SideMenuAdmin";
import HistorialFiltros from "../../components/admin/HistorialFiltros";
import HistorialPaginacion from "../../components/admin/HistorialPaginacion";
import ReportePdfCard from "../../components/admin/ReportePdfCard";

const REGISTROS_POR_PAGINA = 5;

const filtrosIniciales = {
    fechaInicial: "",
    fechaFinal: "",
    usuario: "",
    matricula: "",
    estado: "Todos"
};

function Historial() {

    const [registroSeleccionado, setRegistroSeleccionado] = useState(null);
    const [historial, setHistorial] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);
    const [filtros, setFiltros] = useState(filtrosIniciales);
    const [filtrosAplicados, setFiltrosAplicados] = useState(filtrosIniciales);
    const [pagina, setPagina] = useState(1);

    useEffect(() => {

        cargarHistorial();

    }, []);

    async function cargarHistorial() {

        try {

            const response = await historialService.listar();

            console.log(response.data);

            setHistorial(response.data);

        } catch (error) {

            console.error(error);

        }

    }

    const historialFiltrado = historial.filter((registro) => {

    const texto = (

        registro.nombreUsuario +

        " " +

        registro.matriculaUsuario +

        " " +

        registro.tokenQR +

        " " +

        registro.fechaRegistro + 

        " " +

        registro.estado



    ).toLowerCase();

    return texto.includes(busqueda.toLowerCase());

}).filter((registro) => {

    const f = filtrosAplicados;
    const fecha = String(registro.fecha ?? "").slice(0, 10);

    if (f.fechaInicial && fecha < f.fechaInicial) return false;
    if (f.fechaFinal && fecha > f.fechaFinal) return false;
    if (f.usuario && !String(registro.nombreUsuario ?? "").toLowerCase().includes(f.usuario.toLowerCase())) return false;
    if (f.matricula && !String(registro.matriculaUsuario ?? "").includes(f.matricula)) return false;
    if (f.estado !== "Todos" && registro.estado !== f.estado) return false;

    return true;

});

    const litrosConsumidos = historialFiltrado.reduce(
        (total, registro) => total + (Number(registro.litrosReales) || 0),
        0
    );

    const dispensacionesRealizadas = historialFiltrado.filter(
        (registro) => registro.estado === "COMPLETADA"
    ).length;

    const totalPaginas = Math.max(1, Math.ceil(historialFiltrado.length / REGISTROS_POR_PAGINA));
    const paginaActual = Math.min(pagina, totalPaginas);
    const registrosPagina = historialFiltrado.slice(
        (paginaActual - 1) * REGISTROS_POR_PAGINA,
        paginaActual * REGISTROS_POR_PAGINA
    );

    return (

    <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100 pb-24">

        <SideMenuAdmin
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
        />

        <div className="p-5">

            <div className="mb-6 flex items-start justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold">

                        Historial de consumos

                    </h1>

                    <p className="mt-2 text-gray-600">

                        Consulta y filtra los registros de dispensación.

                    </p>

                </div>

                <button
                    type="button"
                    title="Actualizar historial"
                    onClick={cargarHistorial}
                    className="rounded-full bg-white p-3 text-green-700 shadow-md hover:bg-green-50"
                >

                    <RefreshCw size={20} />

                </button>

            </div>

            <SearchBar

    value={busqueda}

    onChange={(valor) => {
        setBusqueda(valor);
        setPagina(1);
    }}

/>

            <HistorialFiltros
                filtros={filtros}
                onChange={setFiltros}
                onAplicar={() => {
                    setFiltrosAplicados(filtros);
                    setPagina(1);
                }}
                onLimpiar={() => {
                    setFiltros(filtrosIniciales);
                    setFiltrosAplicados(filtrosIniciales);
                    setPagina(1);
                }}
            />

            <div className="grid grid-cols-3 gap-3 mb-6">

                <div className="bg-white rounded-3xl shadow-md p-4 text-center">

                    <ClipboardList size={22} className="mx-auto text-violet-600" />

                    <p className="text-2xl font-bold text-gray-800 mt-2">{historialFiltrado.length}</p>

                    <span className="text-xs text-gray-500">Registros encontrados</span>

                </div>

                <div className="bg-white rounded-3xl shadow-md p-4 text-center">

                    <Droplets size={22} className="mx-auto text-cyan-600" />

                    <p className="text-2xl font-bold text-gray-800 mt-2">{litrosConsumidos.toFixed(2)}</p>

                    <span className="text-xs text-gray-500">Litros consumidos</span>

                </div>

                <div className="bg-white rounded-3xl shadow-md p-4 text-center">

                    <CircleCheck size={22} className="mx-auto text-green-600" />

                    <p className="text-2xl font-bold text-gray-800 mt-2">{dispensacionesRealizadas}</p>

                    <span className="text-xs text-gray-500">Dispensaciones realizadas</span>

                </div>

            </div>

            {

                registrosPagina.map((registro) => (

                    <HistorialCard

    key={registro.clvRegistro}

    registro={registro}

    onClick={setRegistroSeleccionado}

/>

                ))

            }

            <HistorialPaginacion
                pagina={paginaActual}
                totalPaginas={totalPaginas}
                onCambiar={setPagina}
            />

            <ReportePdfCard />

        </div>
<HistorialModal

    abierto={registroSeleccionado != null}

    registro={registroSeleccionado}

    onClose={() => setRegistroSeleccionado(null)}

/>
        <BottomNavAdmin onMenuClick={() => setMenuOpen(true)} />

    </div>

);

}

export default Historial;