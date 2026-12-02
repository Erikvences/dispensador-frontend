import HeaderAdmin from "../../components/admin/HeaderAdmin";
import BottomNavAdmin from "../../components/admin/BottomNavAdmin";
import SideMenuAdmin from "../../components/admin/SideMenuAdmin";
import ConfiguracionDispensadorReal from "../../components/admin/ConfiguracionDispensadorReal";
import MantenimientoPreventivoReal from "../../components/admin/MantenimientoPreventivoReal";
import EstadoHistorialMantenimientoReal from "../../components/admin/EstadoHistorialMantenimientoReal";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function Dispensador() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({
        nombre: "",
        ubicacion: "",
        capacidadLitros: "",
        volumenActual: "",
        fechaActualizacion: "",
        estado: ""
    });
    const [errors, setErrors] = useState({});

    useEffect(() => { cargar(); }, []);

    const cargar = async () => {
        setLoading(true);
        try {
            const resp = await axios.get(`${import.meta.env.VITE_API_URL}/api/dispensador`);
            const d = resp.data;
            setForm({
                nombre: d.nombre || "",
                ubicacion: d.ubicacion || "",
                capacidadLitros: d.capacidadLitros || "",
                volumenActual: d.volumenActual || "",
                fechaActualizacion: d.fechaActualizacion || "",
                estado: d.estado || ""
            });
        } catch (error) {
            console.error(error);
            toast.error(error?.response?.data?.mensaje || error.message || "No fue posible cargar el dispensador.");
        } finally { setLoading(false); }
    };

    const validar = () => {
        const e = {};
        if (!form.nombre || !form.nombre.trim()) e.nombre = "El nombre es obligatorio.";
        if (!form.ubicacion || !form.ubicacion.trim()) e.ubicacion = "La ubicación es obligatoria.";
        const cap = parseFloat(form.capacidadLitros);
        if (isNaN(cap)) e.capacidadLitros = "La capacidad debe ser un número.";
        else if (cap <= 0) e.capacidadLitros = "La capacidad debe ser mayor que cero.";
        else if (cap > 1000) e.capacidadLitros = "La capacidad no puede ser mayor a 1000 L.";
        if (!form.estado) e.estado = "El estado es obligatorio.";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const guardar = async () => {
        if (!validar()) return;
        setSaving(true);
        try {
            const payload = {
                nombre: form.nombre,
                ubicacion: form.ubicacion,
                capacidadLitros: parseFloat(form.capacidadLitros),
                estado: form.estado
            };
            const resp = await axios.put(`${import.meta.env.VITE_API_URL}/api/dispensador`, payload);
            toast.success("Información del dispensador actualizada correctamente.");
            const d = resp.data;
            setForm((f) => ({ ...f, volumenActual: d.volumenActual, capacidadLitros: d.capacidadLitros, fechaActualizacion: d.fechaActualizacion }));
        } catch (error) {
            console.error(error);
            toast.error(error?.response?.data?.mensaje || error.message || "No fue posible guardar los cambios.");
        } finally { setSaving(false); }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="loader">Cargando...</div>
        </div>
    );

    return (
        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100">

            <HeaderAdmin />

            <SideMenuAdmin open={menuOpen} onClose={() => setMenuOpen(false)} />

            <div className="px-5 py-6 max-w-3xl mx-auto">

                <h1 className="text-2xl font-bold mb-6">Dispensador</h1>

                <div className="bg-white p-6 rounded-3xl shadow-md space-y-4">

                    <div>
                        <label className="font-semibold">Nombre</label>
                        <input
                            className={`w-full border rounded-xl p-3 mt-2 ${errors.nombre ? 'border-red-500' : 'border-gray-300'}`}
                            value={form.nombre}
                            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                            maxLength={100}
                        />
                        {errors.nombre && <p className="text-red-600 text-sm mt-1">{errors.nombre}</p>}
                    </div>

                    <div>
                        <label className="font-semibold">Ubicación</label>
                        <input
                            className={`w-full border rounded-xl p-3 mt-2 ${errors.ubicacion ? 'border-red-500' : 'border-gray-300'}`}
                            value={form.ubicacion}
                            onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
                            maxLength={150}
                        />
                        {errors.ubicacion && <p className="text-red-600 text-sm mt-1">{errors.ubicacion}</p>}
                    </div>

                    <div>
                        <label className="font-semibold">Capacidad del tanque</label>
                        <div className="flex items-center gap-3">
                            <input
                                className={`w-full border rounded-xl p-3 mt-2 ${errors.capacidadLitros ? 'border-red-500' : 'border-gray-300'}`}
                                value={form.capacidadLitros}
                                onChange={(e) => setForm({ ...form, capacidadLitros: e.target.value.replace(/[^0-9\.]/g, '') })}
                            />
                            <span className="text-gray-600">Litros</span>
                        </div>
                        {errors.capacidadLitros && <p className="text-red-600 text-sm mt-1">{errors.capacidadLitros}</p>}
                    </div>

                    <div>
                        <label className="font-semibold">Estado</label>
                        <select
                            className={`w-full border rounded-xl p-3 mt-2 ${errors.estado ? 'border-red-500' : 'border-gray-300'}`}
                            value={form.estado}
                            onChange={(e) => setForm({ ...form, estado: e.target.value })}
                        >
                            <option value="">-- Seleccione --</option>
                            <option value="DISPONIBLE">Disponible</option>
                            <option value="MANTENIMIENTO">Mantenimiento</option>
                            <option value="FUERA_SERVICIO">Fuera de servicio</option>
                        </select>
                        {errors.estado && <p className="text-red-600 text-sm mt-1">{errors.estado}</p>}
                    </div>

                    <div>
                        <label className="font-semibold">Volumen actual</label>
                        <p className="mt-2">{form.volumenActual} L</p>
                    </div>

                    <div>
                        <label className="font-semibold">Última actualización</label>
                        <p className="mt-2">{form.fechaActualizacion}</p>
                    </div>

                    <div className="flex justify-end mt-4">
                        <button
                            onClick={guardar}
                            disabled={saving}
                            className="px-6 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 disabled:opacity-60"
                        >
                            {saving ? 'Guardando...' : 'Guardar cambios'}
                        </button>
                    </div>

                </div>

                <ConfiguracionDispensadorReal />

                <MantenimientoPreventivoReal />

                <EstadoHistorialMantenimientoReal />

                <div className="pb-24"></div>

            </div>

            <BottomNavAdmin onMenuClick={() => setMenuOpen(true)} />

        </div>
    );
}

export default Dispensador;