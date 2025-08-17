import { useEffect, useState } from 'react';

type Time = {
    id: number;
    nome: string;
};

export function Admin() {
    const [times, setTimes] = useState<Time[]>([]);
    const [timeSelecionado, setTimeSelecionado] = useState<number | null>(null);
    const [valor, setValor] = useState<number>(0);
    const [novoTime, setNovoTime] = useState<string>('');

    async function carregarTimes() {
        const res = await fetch('http://localhost:8080/times');
        const data = await res.json();
        setTimes(data);
    }

    useEffect(() => {
        carregarTimes();
    }, []);

    async function pontuar(tipo: 'adicionar' | 'remover') {
        if (!timeSelecionado || valor === 0) return;

        const url = tipo === 'adicionar' ? '/pontuar' : '/remover-pontos';

        await fetch(`http://localhost:8080${url}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ timeId: timeSelecionado, valor }),
        });

        alert(`Pontos ${tipo === 'adicionar' ? 'adicionados' : 'removidos'} com sucesso!`);
        setValor(0);
        carregarTimes();
    }

    async function criarTime() {
        if (!novoTime.trim()) return;

        await fetch('http://localhost:8080/times', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome: novoTime }),
        });

        alert('Time criado com sucesso!');
        setNovoTime('');
        carregarTimes();
    }

    async function excluirTime() {
        if (!timeSelecionado) return;

        const confirmacao = confirm('Tem certeza que deseja excluir este time?');
        if (!confirmacao) return;

        await fetch(`http://localhost:8080/times/${timeSelecionado}`, {
            method: 'DELETE',
        });

        alert('Time excluído com sucesso!');
        setTimeSelecionado(null);
        carregarTimes();
    }

    return (
        <div className="max-w-4xl mx-auto mt-12 p-6 bg-white shadow rounded space-y-6">

            <div className="flex justify-end">
                <button
                    onClick={() => {
                        localStorage.removeItem('isAdmin');
                        window.location.href = '/';
                    }}
                    className="text-sm text-red-600 hover:text-red-800 underline"
                >
                    Sair
                </button>
            </div>

            <h2 className="text-2xl font-bold text-blue-700 text-center">Painel do Administrador</h2>

            {/* Linha 1: criar e remover time */}
            <div className="flex flex-wrap gap-4 justify-between items-end">
                <input
                    type="text"
                    className="flex-1 min-w-[150px] p-2 border rounded"
                    placeholder="Nome do novo time"
                    value={novoTime}
                    onChange={(e) => setNovoTime(e.target.value)}
                />

                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    onClick={criarTime}
                >
                    Criar
                </button>

                <select
                    className="flex-1 min-w-[150px] p-2 border rounded"
                    value={timeSelecionado ?? ''}
                    onChange={(e) => setTimeSelecionado(Number(e.target.value))}
                >
                    <option value="">Selecione um time</option>
                    {times.map((time) => (
                        <option key={time.id} value={time.id}>{time.nome}</option>
                    ))}
                </select>

                <button
                    className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
                    onClick={excluirTime}
                >
                    Remover Time
                </button>
            </div>

            <hr />

            {/* Linha 2: pontuação */}
            <div className="flex flex-wrap gap-4 justify-start items-start">
                <select
                    className="p-2 border rounded min-w-[150px]"
                    value={timeSelecionado ?? ''}
                    onChange={(e) => setTimeSelecionado(Number(e.target.value))}
                >
                    <option value="">Selecione um time</option>
                    {times.map((time) => (
                        <option key={time.id} value={time.id}>{time.nome}</option>
                    ))}
                </select>

                <input
                    type="number"
                    className="p-2 border rounded min-w-[100px]"
                    placeholder="Pontos"
                    value={valor}
                    onChange={(e) => setValor(Number(e.target.value))}
                />

                <div className="flex gap-2">
                    <button
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                        onClick={() => pontuar('adicionar')}
                    >
                        Adicionar
                    </button>

                    <button
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                        onClick={() => pontuar('remover')}
                    >
                        Remover
                    </button>
                </div>
            </div>
        </div>
    );
}
