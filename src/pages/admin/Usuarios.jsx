import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import SearchBar from "../../components/admin/SearchBar";
import UsuarioCard from "../../components/admin/UsuarioCard";
import UsuarioModal from "../../components/admin/UsuarioModal";
import SelectorTipoCuenta from "../../components/admin/SelectorTipoCuenta";
import BottomNavAdmin from "../../components/admin/BottomNavAdmin";
import SideMenuAdmin from "../../components/admin/SideMenuAdmin";
import usuarioService from "../../services/usuarioService";

function Usuarios() {

    const [usuarios, setUsuarios] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [modalAbierto, setModalAbierto] = useState(false);
    const [usuarioEditar, setUsuarioEditar] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [selectorAbierto, setSelectorAbierto] = useState(false);
    const [tipoCuenta, setTipoCuenta] = useState(null);

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const obtenerMensajeError = (error) =>
        error.response?.data?.mensaje || error.response?.data?.message || "Ocurrio un error.";

    const cargarUsuarios = async () => {
        try {
            const response = await usuarioService.listar();
            setUsuarios(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const guardarUsuario = async (usuario) => {
        // Prototipo V2: ejemplos mock, administrador y visitante no se envían a la API
        if (usuarioEditar?.esMock || tipoCuenta === "VISITANTE" || tipoCuenta === "ADMINISTRADOR") {
            setModalAbierto(false);
            setUsuarioEditar(null);
            setTipoCuenta(null);
            return;
        }

        try {
            if (usuarioEditar) {
                await usuarioService.actualizar(usuario);
            } else {
                await usuarioService.registrar({
                    nombreusu: usuario.nombreusu,
                    apepatusu: usuario.apepatusu,
                    apematusu: usuario.apematusu,
                    matriculausu: usuario.matriculausu,
                    contrasenausu: usuario.contrasenausu
                });
            }

            setModalAbierto(false);
            setUsuarioEditar(null);
            setTipoCuenta(null);
            cargarUsuarios();
        } catch (error) {
            console.error(error);
            alert(obtenerMensajeError(error));
        }
    };

    const editarUsuario = (usuario) => {
        setUsuarioEditar(usuario);
        setModalAbierto(true);
    };

    const eliminarUsuario = async (usuario) => {
        const confirmar = window.confirm(`Deseas eliminar a ${usuario.nombreusu}?`);

        if (!confirmar) return;

        try {
            await usuarioService.eliminar(usuario.clvUsuario);
            cargarUsuarios();
        } catch (error) {
            console.error(error);
            alert(obtenerMensajeError(error));
        }
    };

    const coincideBusqueda = (usuario) => {
        const texto = (
            usuario.nombreusu +
            " " +
            usuario.apepatusu +
            " " +
            usuario.apematusu +
            " " +
            usuario.matriculausu
        ).toLowerCase();

        return texto.includes(busqueda.toLowerCase());
    };

    const usuariosFiltrados = usuarios.filter(coincideBusqueda);

    return (

        <div className="min-h-screen bg-slate-50 pb-24">

            <SideMenuAdmin
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
            />

            <div className="p-5">

                <h1 className="text-3xl font-bold mb-6">
                    Usuarios
                </h1>

                <SearchBar
                    value={busqueda}
                    onChange={setBusqueda}
                />

                {usuariosFiltrados.map((usuario) => (
                    <UsuarioCard
                        key={usuario.clvUsuario}
                        usuario={usuario}
                        onEditar={editarUsuario}
                        onEliminar={eliminarUsuario}
                    />
                ))}

            </div>

            <button
                onClick={() => setSelectorAbierto(true)}
                className="
                    fixed
                    bottom-24
                    right-6
                    w-16
                    h-16
                    rounded-full
                    bg-green-600
                    text-white
                    shadow-xl
                    hover:scale-110
                    transition
                    flex
                    items-center
                    justify-center
                "
            >
                <Plus size={32} />
            </button>

            <SelectorTipoCuenta
                abierto={selectorAbierto}
                onClose={() => setSelectorAbierto(false)}
                onSeleccionar={(tipo) => {
                    setUsuarioEditar(null);
                    setTipoCuenta(tipo);
                    setSelectorAbierto(false);
                    setModalAbierto(true);
                }}
            />

            <UsuarioModal
                abierto={modalAbierto}
                usuarioEditar={usuarioEditar}
                tipoCuenta={tipoCuenta}
                onClose={() => {
                    setModalAbierto(false);
                    setUsuarioEditar(null);
                    setTipoCuenta(null);
                }}
                onGuardar={guardarUsuario}
            />

            <BottomNavAdmin onMenuClick={() => setMenuOpen(true)} />

        </div>

    );

}

export default Usuarios;
