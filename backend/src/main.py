from fastapi import FastAPI, WebSocket

app = FastAPI(title="Digital Twin API")

@app.get("/health")
async def health_check():
    return {"status": "ok"}



@app.websocket("/ws/sensors")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    await websocket.send_json({"message": "Connected to sensor stream"})
    # In reality, this will loop and yield data from OPC-UA
    await websocket.close()
