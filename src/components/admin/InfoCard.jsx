function InfoCard({ icon, titulo, valor, color }) {
    return (
        <div
            className="
                bg-white
                rounded-3xl
                shadow-md
                p-5
                flex
                flex-col
                items-center
                justify-center
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
            "
        >

            <div
                className={`
                    w-14
                    h-14
                    rounded-full
                    flex
                    items-center
                    justify-center
                    mb-4
                    ${color}
                `}
            >
                {icon}
            </div>

            <h3 className="text-gray-500 text-sm font-medium">

                {titulo}

            </h3>

            <p className="text-2xl font-bold text-gray-800 mt-2">

                {valor}

            </p>

        </div>
    );
}

export default InfoCard;