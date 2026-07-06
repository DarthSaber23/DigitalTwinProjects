from fastapi import FastAPI

app = FastAPI(title="Digital Twin API")

@app.get("/health")
async def health_check():
    return {"status": "ok"}
