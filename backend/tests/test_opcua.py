import pytest
from src.opcua_client import OpcUaConnector

@pytest.mark.asyncio
async def test_opcua_connection_mock(mocker):
    # Mocking the asyncua client
    mock_client = mocker.patch('src.opcua_client.Client')
    mock_client.return_value.connect = mocker.AsyncMock()
    connector = OpcUaConnector("opc.tcp://localhost:4840")
    await connector.connect()
    mock_client.return_value.connect.assert_called_once()
