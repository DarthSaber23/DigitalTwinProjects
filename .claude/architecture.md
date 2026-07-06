# Architecture & Folder Structure

This project follows a structured approach for AI agent collaboration.

## Foldering Structure Explained
- **`.claude/`**: Stores Claude-specific configurations, rules (`CLAUDE.md`), and skills.
- **`.agents/`**: Stores Antigravity-specific configurations, rules (`AGENTS.md`), and skills.
- **`backend/`**: Contains the FastAPI Python application for the OPC-UA and TimescaleDB integrations.
- **`frontend/`**: Contains the Vite React application for the Digital Twin Dashboard and Drawing Studio.
- **`main/`**: (Deprecated/Unused) Originally intended for main source code, but superseded by `backend/` and `frontend/`.
- **`Handover/`**: Holds session handover documents (`progress.md` and `bugs.md`) to maintain state between different AI agent sessions.
- **Graphify/Mempalace/Speckit**: Integrated for knowledge graph and context retention.
