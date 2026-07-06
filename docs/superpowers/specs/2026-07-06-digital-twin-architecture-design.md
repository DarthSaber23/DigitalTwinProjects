# Digital Twin System Architecture & Specifications

## Overview
This document defines the high-level architecture and implementation phases for the Digital Twin Project. The project provides real-time visualization of room temperature and humidity using heatmaps over custom-drawn floor plans.

## Project Decomposition
Due to its complexity, the project is divided into three independent sub-projects:

### Sub-Project 1: The Data Pipeline (Backend)
- **Role:** Connects to the OPC-UA server and TimescaleDB, processes data, and exposes it via WebSockets.
- **Tech Stack:** Python, FastAPI, `asyncua`.
- **Architecture:** 
  - **OPC-UA Client:** Subscribes to real-time temperature and humidity updates.
  - **TimescaleDB Connector:** Fetches historical data and writes new readings for persistence.
  - **WebSocket Gateway:** Broadcasts real-time updates to connected frontend clients.
- **Data Flow:** OPC-UA Server -> Python asyncua Client -> TimescaleDB (store) & WebSocket Gateway (stream) -> Frontend.

### Sub-Project 2: The Drawing Studio (Frontend)
- **Role:** Allows users to map their physical rooms into digital floor plans.
- **Tech Stack:** React (Vite), `fabric.js`.
- **Features:** 
  - Draw walls and boundaries.
  - Place doors and room elements.
  - Drag and drop sensor markers and map them to their corresponding OPC-UA node IDs.
- **Output:** A JSON object detailing wall polygons and sensor coordinates.

### Sub-Project 3: The Digital Twin Dashboard (Frontend)
- **Role:** The core visualizer for the heatmap and real-time updates.
- **Tech Stack:** React (Vite), Canvas API, `heatmap.js` (customized).
- **Features:** 
  - Renders the floor plan JSON.
  - Listens to the WebSocket Gateway.
  - **Strict Boundary Heatmap:** Uses Canvas `clip()` and masking based on wall polygons to ensure heat gradients do not bleed across drawn walls, fulfilling the strict boundary physics requirement.

## Constraints & Rules
- **Wall Boundaries:** Heatmaps MUST respect wall boundaries (heat stops exactly at the wall).
- **Component Independence:** The Drawing Studio should be a standalone component capable of exporting JSON that the Dashboard can independently consume.
