from asyncua import Client

class OpcUaConnector:
    def __init__(self, endpoint: str):
        self.endpoint = endpoint
        self.client = Client(url=self.endpoint)

    async def connect(self):
        await self.client.connect()
        
    async def disconnect(self):
        await self.client.disconnect()
