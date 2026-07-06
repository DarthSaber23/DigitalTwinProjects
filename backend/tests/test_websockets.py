import pytest
from fastapi.testclient import TestClient
from src.main import app

def test_websocket_endpoint():
    client = TestClient(app)
    with client.websocket_connect("/ws/sensors") as websocket:
        data = websocket.receive_json()
        assert "message" in data
