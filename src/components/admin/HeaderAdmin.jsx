function HeaderAdmin() {
    const nombre = localStorage.getItem("nombre") || "Administrador";

    const obtenerSaludo = () => {
        const hora = new Date().getHours();

        if (hora < 12) return "Buenos días";
        if (hora < 19) return "Buenas tardes";

        return "Buenas noches";
    };

    return (
        <header className="bg-white rounded-b-3xl shadow-lg px-6 pt-6 pb-8">

            <div className="flex items-center gap-4">

                <img
                    src="/logo-utsem.png"
                    alt="Logo UTSEM"
                    className="h-16 w-16 rounded-full object-cover"
                />

                <div className="mt-4">

                <p className="text-gray-500 text-sm">

                    {obtenerSaludo()} 👋

                </p>

                <h1 className="text-2xl font-bold text-gray-800 mt-1">

                    {nombre}

                </h1>

                <span className="inline-block mt-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">

                    Administrador

                </span>

                </div>

            </div>

        </header>
    );
}

export default HeaderAdmin;