import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

type Time = {
  id: number;
  nome: string;
  totalPontos: number;
};

export function RankingGrafico() {
  const [times, setTimes] = useState<Time[]>([]);

  async function carregarTimes() {
    const res = await fetch('http://localhost:8080/times');
    const data = await res.json();
    setTimes(data);
  }

  useEffect(() => {
    carregarTimes(); // primeira vez
    const interval = setInterval(carregarTimes, 5000); // a cada 5s
    return () => clearInterval(interval); // limpar ao desmontar
  }, []);

  const dadosOrdenados = times.sort((a, b) => b.totalPontos - a.totalPontos);

  const data = {
    labels: dadosOrdenados.map((time) => time.nome),
    datasets: [
      {
        label: 'Pontos',
        data: dadosOrdenados.map((time) => time.totalPontos),
        backgroundColor: [
          '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'
        ],
        borderRadius: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    animation: {
      duration: 1000,
      easing: 'easeOutBounce' as const,
    },
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="max-w-4xl mx-auto mt-12 bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">Gráfico de Pontuação</h2>
      <Bar data={data} options={options} />
    </div>
  );
}
