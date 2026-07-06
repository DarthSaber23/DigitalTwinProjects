import { DrawingStudio } from './components/DrawingStudio';
import { Dashboard } from './components/Dashboard';

function App() {
  const dummyFloorPlanJSON = {
    objects: [
      { type: 'wall', x1: 50, y1: 50, x2: 250, y2: 50, strokeWidth: 5 },
      { type: 'wall', x1: 250, y1: 50, x2: 250, y2: 250, strokeWidth: 5 },
      { type: 'wall', x1: 250, y1: 250, x2: 50, y2: 250, strokeWidth: 5 },
      { type: 'wall', x1: 50, y1: 250, x2: 50, y2: 50, strokeWidth: 5 },
      { type: 'sensor', id: 'sensor-1', x: 100, y: 100, radius: 10 },
      { type: 'sensor', id: 'sensor-2', x: 200, y: 200, radius: 10 },
    ]
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ 
        padding: '20px 40px', 
        borderBottom: '1px solid var(--panel-border)',
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(10px)'
      }}>
        <h1 style={{ 
          fontSize: '1.5rem', 
          letterSpacing: '2px', 
          color: 'var(--accent-cyan)',
          textShadow: '0 0 10px var(--accent-cyan-glow)',
          margin: 0
        }}>
          DIGITAL TWIN <span style={{ color: 'var(--text-secondary)' }}>//</span> CORE CONTROL
        </h1>
      </header>

      <main style={{ 
        flex: 1, 
        display: 'flex', 
        padding: '30px', 
        gap: '30px',
        height: 'calc(100vh - 80px)'
      }}>
        
        {/* Left Column: Drawing Studio */}
        <section className="glass-panel" style={{ flex: '1', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
           <DrawingStudio />
        </section>

        {/* Right Column: Dashboard */}
        <section className="glass-panel" style={{ flex: '1.5', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
           <Dashboard floorPlanJSON={dummyFloorPlanJSON} />
        </section>

      </main>
    </div>
  )
}

export default App
