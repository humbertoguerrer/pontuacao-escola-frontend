import { useEffect, useState } from 'react';

type Time = {
  id: number;
  nome: string;
  totalPontos: number;
};

export function Ranking() {
  const [times, setTimes] = useState<Time[]>([]);

  useEffect(() => {
    fetch('http://localhost:8080/times')
      .then((res) => res.json())
      .then(setTimes);
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-12 p-4 bg-white shadow rounded">
      <h1 className="text-2xl font-bold text-center mb-6 text-blue-700">Ranking de Pontuação</h1>
      <ul className="space-y-2">
        {times
          .sort((a, b) => b.totalPontos - a.totalPontos)
          .map((time, index) => (
            <li
              key={time.id}
              className="flex justify-between items-center p-3 bg-blue-50 rounded shadow-sm"
            >
              <span className="font-medium">{index + 1}º - {time.nome}</span>
              <span className="text-lg font-bold text-blue-900">{time.totalPontos} pts</span>
            </li>
          ))}
      </ul>
    </div>
  );
}
