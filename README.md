# PFMS — Personal Finance Management System (Prototype)

Lab 14 prototype: React + FastAPI, hardcoded fixtures, design patterns (Strategy, Composite, Singleton stub, State stub), and AI recommendations (OpenAI or mock).

## Quick start

### Backend

```powershell
cd d:\sda\pfms\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Optional live LLM tips:

```powershell
$env:OPENAI_API_KEY = "sk-..."
```

Without an API key, recommendations use built-in mock tips.

### Frontend

```powershell
cd d:\sda\pfms\frontend
npm install
npm run dev
```

Open http://localhost:5173

## Demo flow

1. **Dashboard** — KPI cards (income, expenses, savings); click **Get Recommendations** for AI tips.
2. **Transactions** — Categorized list from `fixtures.py`.
3. **Goals** — Emergency Fund, Vacation 2025, etc. with progress bars.
4. **Reports** — Pie (by category), bar (income vs expenses), line (savings trend).

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/transactions` | Transaction list |
| GET | `/goals` | Savings goals |
| GET | `/reports/summary` | Summary + charts data |
| POST | `/recommendations` | AI tips `{ tips: string[] }` |

## Patterns (backend)

- `services/budgeting_strategy.py` — Strategy (50/30/20, zero-based)
- `services/account_composite.py` — Composite account tree
- `patterns/singleton_db.py` — Singleton (stub)
- `patterns/state_pattern.py` — State (stub)
- `stubs/` — auth, ingestion, investment rebalance placeholders
