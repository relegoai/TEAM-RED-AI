# TEAM-RED-AI 🔴

> **AI-Powered Red Team Operations Terminal**

Enterprise-grade AI assistant for penetration testing methodology, tool output analysis, and strategic guidance. Built for security professionals.

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.10+-red?style=flat-square&logo=python" alt="Python">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/FastAPI-0.100+-green?style=flat-square&logo=fastapi" alt="FastAPI">
  <img src="https://img.shields.io/badge/License-Educational-blue?style=flat-square" alt="License">
</p>

---

## Overview

TEAM-RED-AI is a full-stack web application providing expert AI assistance for penetration testing operations. The multi-agent architecture routes requests to specialized agents for reconnaissance, exploitation, privilege escalation, and post-exploitation guidance.

**Key Features:**
- 🤖 Real-time chat interface with specialized AI security agents
- 🔍 Multi-agent system with expert pentest agents (Recon, Exploit, PrivEsc, Post-Ex)
- 📸 **Vision Analysis** - Upload/paste screenshots for AI analysis
- 💬 Conversation history with persistent session management
- 📝 Rich markdown rendering with syntax-highlighted code blocks
- 📎 File attachments (logs, configs, scripts)
- 🛠️ Tool output analysis (nmap, gobuster, linpeas, BloodHound, etc.)
- 📚 Methodology guidance for OSCP, HackTheBox, and real engagements

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| Backend | FastAPI + OpenAI Agents SDK (Python 3.10+) |
| Frontend | Next.js 16 + React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Database | SQLite (conversation storage) |
| AI Engine | OpenAI GPT-4 with multi-agent handoffs |

---

## Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- OpenAI API Key

### Installation

```bash
git clone https://github.com/yourusername/TEAM-RED-AI.git
cd TEAM-RED-AI
```

**Backend Setup:**
```bash
cd backend
python3 -m venv env
source env/bin/activate
pip install -r requirements.txt
```

**Frontend Setup:**
```bash
cd frontend
npm install
```

**Environment Configuration:**

Create `backend/.env`:
```bash
OPENAI_API_KEY=your-api-key-here
```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
source env/bin/activate
python api_server.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Access the application at **http://localhost:3000**

---

## API Reference

### Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api/chat` | POST | Send chat message |
| `/api/conversations` | GET | List conversations |
| `/api/conversations/{id}` | GET | Get conversation |

### Chat Request

```json
{
  "message": "Analyze this nmap output...",
  "conversation_id": "optional-id",
  "images": ["base64-encoded-image-data"]
}
```

---

## Usage Examples

### Text Analysis
```
nmap -sC -sV -p- --open 10.10.11.77
Starting Nmap 7.95...
[paste your output]
```

### Image Analysis
- **Paste**: Press `Ctrl+V` to paste screenshots directly into the chat
- **Upload**: Click the 📎 icon to upload images (PNG, JPG, GIF, WebP)
- Great for analyzing web apps, terminal output, BloodHound graphs, etc.

---

## Project Structure

```
TEAM-RED-AI/
├── backend/
│   ├── api_server.py
│   ├── requirements.txt
│   └── src/
│       ├── config/
│       ├── models/
│       ├── red_agents/
│       └── tools/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── types/
└── README.md
```

---

## Agent Architecture

| Agent | Specialization |
|-------|----------------|
| **Triage** | Request routing and initial assessment |
| **Enumeration (RECON)** | Reconnaissance, scanning, and service enumeration |
| **Exploitation (EXPLOIT)** | Vulnerability research and exploit guidance |
| **Privilege Escalation (PRIVESC)** | Windows/Linux privilege escalation techniques |
| **Post-Exploitation (POST-EX)** | Lateral movement, persistence, and data exfiltration |
| **Vision Analyst (VISION)** | Screenshot and terminal output image analysis |

---

## Security Notice

⚠️ **IMPORTANT:**
- This tool provides **guidance only** - no commands are executed
- Always obtain proper authorization before testing
- Use only in legal, ethical scenarios
- Review all suggested commands before execution
- Keep your API key secure

---

## Development

**Backend (with auto-reload):**
```bash
uvicorn api_server:app --reload --host 0.0.0.0 --port 8000
```

**Frontend (with hot-reload):**
```bash
npm run dev
```

**Production Build:**
```bash
cd frontend && npm run build
```

---

## Troubleshooting

**Backend Issues:**
```bash
pip install -r requirements.txt --force-reinstall
```

**Frontend Issues:**
```bash
rm -rf node_modules && npm install
```

**API Connection:**
- Verify backend is running on port 8000
- Check CORS configuration in `api_server.py`

---

## Support

Developed by [RelegoAI](https://www.relegoai.dev)

<a href="https://buymeacoffee.com/relegoaio" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-red.png" alt="Buy Me A Coffee" height="50">
</a>

**Connect:**
- Website: [relegoai.dev](https://www.relegoai.dev)
- Links: [linktr.ee/relegoai](https://linktr.ee/relegoai)

---

## License

For educational and authorized security testing only.

---

**Stay Ethical. Stay Legal. 🛡️**
