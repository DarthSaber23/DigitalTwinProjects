# Digital Twin Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete Digital Twin system including a Python backend (TimescaleDB & OPC-UA) and a React frontend (Drawing Studio & strict boundary Heatmap Dashboard).

**Architecture:** The Python backend connects to an OPC-UA server and TimescaleDB, serving real-time sensor data over WebSockets. The React frontend is split into two parts: a Fabric.js based Drawing Studio to generate JSON floor plans, and a Dashboard that uses Canvas masking to render heatmaps that strictly respect drawn walls.

**Architecture Diagram:**
```mermaid
graph TD
    subgraph "Sub-Project 1: Data Pipeline (Backend)"
        OPC[OPC-UA Server] -->|asyncua| API[FastAPI Backend]
        API <-->|asyncpg| TS[(TimescaleDB)]
        API -->|WebSockets| WS[WebSocket Gateway]
    end
    subgraph "Sub-Project 2: Drawing Studio"
        UI1[Fabric.js Canvas] -->|Export| JSON[Floor Plan JSON]
    end
    subgraph "Sub-Project 3: Digital Twin Dashboard"
        JSON --> UI2[Canvas Masking & Heatmap.js]
        WS --> UI2
    end
```

**Tech Stack:** Python, FastAPI, `asyncua`, TimescaleDB, React (Vite), `fabric.js`, `heatmap.js`.

---

## Sub-Project 1: The Data Pipeline (Backend)

### Task 1.1: Setup Python Backend Scaffold & Dependencies

**Files:**
- Create: `backend/requirements.txt`
- Create: `backend/src/main.py`
- Test: `backend/tests/test_main.py`

- [ ] **Step 1: Write the failing test**
```python
# backend/tests/test_main.py
from fastapi.testclient import TestClient
from src.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
```

- [ ] **Step 2: Run test to verify it fails**
Run: `pytest backend/tests/test_main.py`
Expected: FAIL (module not found)

- [ ] **Step 3: Write minimal implementation**
```python
# backend/src/main.py
from fastapi import FastAPI

app = FastAPI(title="Digital Twin API")

@app.get("/health")
async def health_check():
    return {"status": "ok"}
```
```text
# backend/requirements.txt
fastapi
uvicorn
asyncua
asyncpg
pytest
httpx
websockets
```

- [ ] **Step 4: Run test to verify it passes**
Run: `pytest backend/tests/test_main.py`
Expected: PASS

- [ ] **Step 5: Commit**
```bash
git add backend/
git commit -m "feat(backend): scaffold FastAPI app and tests"
```

### Task 1.2: OPC-UA Client Connection

**Files:**
- Create: `backend/src/opcua_client.py`
- Test: `backend/tests/test_opcua.py`

- [ ] **Step 1: Write the failing test**
```python
# backend/tests/test_opcua.py
import pytest
from src.opcua_client import OpcUaConnector

@pytest.mark.asyncio
async def test_opcua_connection_mock(mocker):
    # Mocking the asyncua client
    mock_client = mocker.patch('src.opcua_client.Client')
    connector = OpcUaConnector("opc.tcp://localhost:4840")
    await connector.connect()
    mock_client.return_value.connect.assert_called_once()
```

- [ ] **Step 2: Run test to verify it fails**
Run: `pytest backend/tests/test_opcua.py`
Expected: FAIL

- [ ] **Step 3: Write minimal implementation**
```python
# backend/src/opcua_client.py
from asyncua import Client

class OpcUaConnector:
    def __init__(self, endpoint: str):
        self.endpoint = endpoint
        self.client = Client(url=self.endpoint)

    async def connect(self):
        await self.client.connect()
        
    async def disconnect(self):
        await self.client.disconnect()
```

- [ ] **Step 4: Run test to verify it passes**
Run: `pytest backend/tests/test_opcua.py` (ensure `pytest-mock` and `pytest-asyncio` are installed)
Expected: PASS

- [ ] **Step 5: Commit**
```bash
git add backend/src/opcua_client.py backend/tests/test_opcua.py
git commit -m "feat(backend): add basic OPC-UA connector"
```

### Task 1.3: WebSocket Gateway

**Files:**
- Modify: `backend/src/main.py`
- Test: `backend/tests/test_websockets.py`

- [ ] **Step 1: Write the failing test**
```python
# backend/tests/test_websockets.py
import pytest
from fastapi.testclient import TestClient
from src.main import app

def test_websocket_endpoint():
    client = TestClient(app)
    with client.websocket_connect("/ws/sensors") as websocket:
        data = websocket.receive_json()
        assert "message" in data
```

- [ ] **Step 2: Run test to verify it fails**
Run: `pytest backend/tests/test_websockets.py`
Expected: FAIL (404 Not Found)

- [ ] **Step 3: Write minimal implementation**
```python
# Append to backend/src/main.py
from fastapi import WebSocket

@app.websocket("/ws/sensors")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    await websocket.send_json({"message": "Connected to sensor stream"})
    # In reality, this will loop and yield data from OPC-UA
    await websocket.close()
```

- [ ] **Step 4: Run test to verify it passes**
Run: `pytest backend/tests/test_websockets.py`
Expected: PASS

- [ ] **Step 5: Commit**
```bash
git commit -am "feat(backend): add websocket endpoint for sensors"
```

---

## Sub-Project 2: The Drawing Studio (Frontend)

### Task 2.1: Setup Vite React App

**Files:**
- Create: `frontend/package.json`
- Create: `frontend/src/App.jsx`
- Create: `frontend/src/components/DrawingStudio.jsx`

- [ ] **Step 1: Scaffold Vite App**
```bash
npx -y create-vite@latest frontend --template react
cd frontend && npm install fabric
```

- [ ] **Step 2: Minimal implementation**
```jsx
# frontend/src/components/DrawingStudio.jsx
import React, { useEffect, useRef } from 'react';
import { fabric } from 'fabric';

export function DrawingStudio() {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = new fabric.Canvas(canvasRef.current, { width: 800, height: 600 });
        return () => canvas.dispose();
    }, []);
    return <div><canvas ref={canvasRef} /></div>;
}
```

- [ ] **Step 3: Verify App runs**
(Manual verification step: load the page and ensure canvas is visible)

- [ ] **Step 4: Commit**
```bash
git add frontend/
git commit -m "feat(frontend): scaffold react app and fabric canvas"
```

### Task 2.2: Drawing Walls & Exporting JSON

**Files:**
- Modify: `frontend/src/components/DrawingStudio.jsx`

- [ ] **Step 1: Add Wall Drawing Logic**
```jsx
# Add inside DrawingStudio component
const addWall = (canvas) => {
    const line = new fabric.Line([50, 50, 200, 50], {
        stroke: 'black', strokeWidth: 5, type: 'wall'
    });
    canvas.add(line);
};

const exportPlan = (canvas) => {
    const json = canvas.toJSON(['type', 'sensorId']);
    console.log(JSON.stringify(json));
    return json;
};
```

- [ ] **Step 2: Verify export functionality**
(Manual test: click add wall, click export, verify console output)

- [ ] **Step 3: Commit**
```bash
git commit -am "feat(frontend): add wall drawing and JSON export"
```

---

## Sub-Project 3: Digital Twin Dashboard (Frontend)

### Task 3.1: Dashboard & JSON Rendering

**Files:**
- Create: `frontend/src/components/Dashboard.jsx`

- [ ] **Step 1: Implement Canvas Rendering from JSON**
```jsx
# frontend/src/components/Dashboard.jsx
import React, { useEffect, useRef } from 'react';

export function Dashboard({ floorPlanJSON }) {
    const canvasRef = useRef(null);
    
    useEffect(() => {
        const ctx = canvasRef.current.getContext('2d');
        // Parse floorPlanJSON and draw walls on context
        if (floorPlanJSON && floorPlanJSON.objects) {
            floorPlanJSON.objects.filter(o => o.type === 'wall').forEach(wall => {
                ctx.beginPath();
                ctx.moveTo(wall.x1, wall.y1);
                ctx.lineTo(wall.x2, wall.y2);
                ctx.lineWidth = wall.strokeWidth;
                ctx.stroke();
            });
        }
    }, [floorPlanJSON]);
    
    return <canvas ref={canvasRef} width={800} height={600} />;
}
```

- [ ] **Step 2: Commit**
```bash
git add frontend/src/components/Dashboard.jsx
git commit -m "feat(frontend): render walls from JSON"
```

### Task 3.2: Heatmap Boundary Masking

**Files:**
- Modify: `frontend/src/components/Dashboard.jsx`

- [ ] **Step 1: Add Heatmap Masking Logic**
```jsx
# Update useEffect in Dashboard.jsx to apply clipping mask
// 1. Draw clipping path based on room polygon coordinates (derived from walls)
ctx.save();
ctx.beginPath();
// (Logic to connect wall endpoints into a closed room polygon)
ctx.clip(); 
// 2. Render Heatmap inside the clipped region
// (Heatmap generation logic here)
ctx.restore(); // Prevents heatmap from bleeding outside the polygon
```

- [ ] **Step 2: Commit**
```bash
git commit -am "feat(frontend): implement strict boundary clipping for heatmap"
```

### Task 3.3: Sensor to OPC-UA Tag Mapping UI

**Files:**
- Modify: `frontend/src/components/Dashboard.jsx`

- [ ] **Step 1: Add Mapping UI**
```jsx
# Update Dashboard.jsx to include a side panel or modal
// When a user clicks on a sensor on the canvas, show an input field
// to map that specific sensor's internal ID to its corresponding OPC-UA tag.
// Save this mapping in state so it can be used to listen to the right WebSocket messages.
```

- [ ] **Step 2: Commit**
```bash
git commit -am "feat(frontend): add UI to map sensors to OPC-UA tags"
```
