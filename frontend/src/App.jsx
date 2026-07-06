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
    <div>
      <DrawingStudio />
      <Dashboard floorPlanJSON={dummyFloorPlanJSON} />
    </div>
  )
}

export default App
