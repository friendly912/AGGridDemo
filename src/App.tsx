import { GridExplorer } from './components/GridExplorer';

function App() {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>
        <h1 style={{ fontSize: 18, margin: 0 }}>工程管理データグリッド</h1>
      </header>
      <main style={{ flex: 1, minHeight: 0 }}>
        <GridExplorer />
      </main>
    </div>
  );
}

export default App;
