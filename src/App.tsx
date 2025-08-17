import { Ranking } from './components/Ranking';
import { Admin } from './components/Admin';
import { RankingGrafico } from './components/RankingGrafico';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-12">
      <Ranking />
      <RankingGrafico />
      <Admin />
    </div>
  );
}

export default App;
