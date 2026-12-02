function ReportCard({

    titulo,

    valor,

    icon,

    color

}){

    return(

        <div className="bg-white rounded-3xl shadow-md p-5">

            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}>

                {icon}

            </div>

            <h3 className="mt-4 text-gray-500">

                {titulo}

            </h3>

            <p className="text-3xl font-bold mt-1">

                {valor}

            </p>

        </div>

    );

}

export default ReportCard;