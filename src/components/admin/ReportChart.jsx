import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function ReportChart({ labels, datos, periodo }) {

    if (!labels || !datos) {

        return (
            <div className="h-72 flex items-center justify-center text-gray-400">
                Sin información
            </div>
        );

    }

    // Color dependiendo del período
    let color = "#16a34a";

    switch (periodo) {

        case "HOY":
            color = "#2563eb"; // Azul
            break;

        case "SEMANA":
            color = "#16a34a"; // Verde
            break;

        case "MES":
            color = "#ea580c"; // Naranja
            break;

        case "AÑO":
            color = "#7c3aed"; // Morado
            break;

    }

    const data = {

        labels,

        datasets: [

            {

                label: "Litros dispensados",

                data: datos,

                backgroundColor: color,

                borderRadius: 8,

                maxBarThickness: 35

            }

        ]

    };

    const options = {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {

                display: false

            },

            title: {

                display: true,

                text: "Consumo de agua"

            }

        },

        scales: {

            x: {

                grid: {

                    display: false

                },

                ticks: {

                    callback: function (value, index) {

                        // Semana y hoy muestran todo
                        if (labels.length <= 10)
                            return labels[index];

                        // Mes
                        if (labels.length <= 31)
                            return index % 5 === 0 ? labels[index] : "";

                        // Por si algún día hay más datos
                        return index % 3 === 0 ? labels[index] : "";

                    }

                }

            },

            y: {

                beginAtZero: true,

                ticks: {

                    precision: 0

                }

            }

        }

    };

    return (

        <div className="h-80">

            <Bar

                data={data}

                options={options}

            />

        </div>

    );

}

export default ReportChart;