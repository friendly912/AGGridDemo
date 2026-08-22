import { useState } from 'react';
import './App.css';
import { GridExplorer } from './components/GridExplorer';
import { GanttGrid } from './gantt-poc/GanttGrid';

type View = 'grid' | 'gantt-poc';

function App() {
  const [view, setView] = useState<View>('grid');

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">工程管理データグリッド</h1>
        <span className="app-subtitle">Supabase連携プロトタイプ</span>
        <nav className="app-nav">
          <button
            type="button"
            className={view === 'grid' ? 'app-nav-btn is-active' : 'app-nav-btn'}
            onClick={() => setView('grid')}
          >
            データグリッド
          </button>
          <button
            type="button"
            className={view === 'gantt-poc' ? 'app-nav-btn is-active' : 'app-nav-btn'}
            onClick={() => setView('gantt-poc')}
          >
            ガントチャート(PoC)
          </button>
        </nav>
      </header>
      <main className="app-body">{view === 'grid' ? <GridExplorer /> : <GanttGrid />}</main>
    </div>
  );
}

export default App;
