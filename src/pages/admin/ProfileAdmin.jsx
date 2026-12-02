import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    ArrowLeft,
    User,
    Save,
    Lock
} from "lucide-react";

function ProfileAdmin() {
    const navigate = useNavigate();
    const clvUsuario = localStorage.getItem("clvUsuario");

    const [usuario, setUsuario] = useState({
        nombreusu: "",
        apepatusu: "",
        apematusu: "",
        matriculausu: "",
        clvRol: "",
        estadousu: ""
    });

    useEffect(() => {
        obtenerUsuario();
    }, []);

    async function obtenerUsuario() {
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/usuarios/${clvUsuario}`
            );

            setUsuario(response.data);
        } catch (error) {
            console.log(error);
            alert("No fue posible obtener el perfil.");
        }
    }

    async function guardarCambios() {
        try {
            await axios.put(
                `${import.meta.env.VITE_API_URL}/api/usuarios`,
                usuario
            );

            alert("Perfil actualizado correctamente.");
        } catch (error) {
            alert("No fue posible actualizar el perfil.");
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-slate-100">
            <div className="bg-green-700 text-white rounded-b-[40px] shadow-xl p-8">
                <button onClick={() => navigate("/admin/dashboard")} className="mb-5">
                    <ArrowLeft size={28} />
                </button>

                <h1 className="text-3xl font-bold">Mi Perfil</h1>
                <p className="text-green-100 mt-2">Administrador</p>
            </div>

            <div className="p-6 space-y-6">
                <div className="bg-white rounded-3xl shadow-lg p-8">
                    <div className="flex flex-col items-center">
                        <User size={90} className="text-green-700" />
                        <h2 className="text-2xl font-bold mt-4">
                            {usuario.nombreusu} {usuario.apepatusu}
                        </h2>
                    </div>

                    <div className="mt-8 space-y-5">
                        <div>
                            <label className="font-semibold">Nombre</label>
                            <input
                                className="w-full border rounded-xl p-3 mt-2"
                                value={usuario.nombreusu}
                                onChange={(e) =>
                                    setUsuario({ ...usuario, nombreusu: e.target.value })
                                }
                            />
                        </div>

                        <div>
                            <label className="font-semibold">Apellido paterno</label>
                            <input
                                className="w-full border rounded-xl p-3 mt-2"
                                value={usuario.apepatusu}
                                onChange={(e) =>
                                    setUsuario({ ...usuario, apepatusu: e.target.value })
                                }
                            />
                        </div>

                        <div>
                            <label className="font-semibold">Apellido materno</label>
                            <input
                                className="w-full border rounded-xl p-3 mt-2"
                                value={usuario.apematusu}
                                onChange={(e) =>
                                    setUsuario({ ...usuario, apematusu: e.target.value })
                                }
                            />
                        </div>

                        <div>
                            <label className="font-semibold">Matrícula</label>
                            <input
                                className="w-full border rounded-xl p-3 mt-2 bg-gray-100"
                                value={usuario.matriculausu}
                                readOnly
                            />
                        </div>

                        <div>
                            <label className="font-semibold">Rol</label>
                            <input
                                className="w-full border rounded-xl p-3 mt-2 bg-gray-100"
                                value={usuario.clvRol}
                                readOnly
                            />
                        </div>

                        <div>
                            <label className="font-semibold">Estado</label>
                            <input
                                className="w-full border rounded-xl p-3 mt-2 bg-gray-100"
                                value={usuario.estadousu}
                                readOnly
                            />
                        </div>
                    </div>

                    <button
                        className="w-full bg-green-700 hover:bg-green-800 transition rounded-xl text-white py-4 mt-8 flex justify-center items-center gap-3"
                        onClick={guardarCambios}
                    >
                        <Save />
                        Guardar cambios
                    </button>
                </div>

                <div className="bg-white rounded-3xl shadow-lg p-8">
                    <button
                        onClick={() => navigate("/change-password")}
                        className="w-full bg-white rounded-xl shadow p-4 hover:bg-green-50 transition flex items-center justify-center gap-3 text-green-700 font-semibold border border-green-100"
                    >
                        <Lock size={20} />
                        Cambiar contraseña
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProfileAdmin;
