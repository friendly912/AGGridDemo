import './App.css';
import { GridExplorer } from './components/GridExplorer';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">工程管理データグリッド</h1>
        <span className="app-subtitle">Supabase連携プロトタイプ</span>
      </header>
      <main className="app-body">
        <GridExplorer />
      </main>
    </div>
  );
}

export default App;
