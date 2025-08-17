import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Ranking } from './components/Ranking';
import { RankingGrafico } from './components/RankingGrafico';
import { Admin } from './components/Admin';

function Login() {
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  function logar() {
    if (senha === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      window.location.href = '/admin';
    } else {
      setErro('Senha incorreta');
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-6 rounded shadow w-full max-w-xs space-y-4 text-center">
        <h1 className="text-xl font-bold text-blue-700">Login do Administrador</h1>

        <div className="flex flex-col items-center space-y-2">
          <input
            type="password"
            placeholder="Digite a senha"
            className="w-40 p-2 border rounded text-center"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          {erro && <p className="text-red-600 text-sm">{erro}</p>}

          <button
            className="w-40 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            onClick={logar}
          >
            Entrar
          </button>
        </div>
      </div>
    </div>
  );
}

function RotaProtegida({ children }: { children: React.ReactNode }) {
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  return isAdmin ? children : <Navigate to="/login" />;
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-gray-100 p-6 space-y-12 relative">
              {/* 🔒 Botão fixo no canto superior direito da TELA */}
              <div className="fixed top-4 right-6 z-50">
                <a
                  href="/login"
                  className="text-2xl text-blue-600 hover:text-blue-800"
                  title="Acessar painel do administrador"
                >
                  🔒
                </a>
              </div>

              <Ranking />
              <RankingGrafico />
            </div>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <RotaProtegida>
              <Admin />
            </RotaProtegida>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
