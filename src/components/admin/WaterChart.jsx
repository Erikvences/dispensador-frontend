import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

const data = [
    {
        hora: "8:00",
        nivel: 100
    },
    {
        hora: "10:00",
        nivel: 95
    },
    {
        hora: "12:00",
        nivel: 90
    },
    {
        hora: "14:00",
        nivel: 82
    },
    {
        hora: "16:00",
        nivel: 74
    },
    {
        hora: "18:00",
        nivel: 69
    }
];

function WaterChart() {

    return (

        <div className="bg-white rounded-3xl shadow-md p-5">

            <div className="flex justify-between items-center mb-4">

                <div>

                    <h2 className="text-xl font-bold text-gray-800">

                        Nivel del tanque

                    </h2>

                    <p className="text-gray-500 text-sm">

                        Últimas horas

                    </p>

                </div>

                <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">

                    69%

                </div>

            </div>

            <ResponsiveContainer
                width="100%"
                height={250}
            >

                <AreaChart data={data}>

                    <defs>

                        <linearGradient
                            id="colorNivel"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >

                            <stop
                                offset="5%"
                                stopColor="#3B82F6"
                                stopOpacity={0.7}
                            />

                            <stop
                                offset="95%"
                                stopColor="#3B82F6"
                                stopOpacity={0}
                            />

                        </linearGradient>

                    </defs>

                    <XAxis
                        dataKey="hora"
                    />

                    <YAxis
                        domain={[0,100]}
                    />

                    <Tooltip/>

                    <Area
                        type="monotone"
                        dataKey="nivel"
                        stroke="#2563EB"
                        strokeWidth={3}
                        fill="url(#colorNivel)"
                    />

                </AreaChart>

            </ResponsiveContainer>

        </div>

    );

}

export default WaterChart;