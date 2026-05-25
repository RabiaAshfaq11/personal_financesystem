from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import goals, recommendations, reports, transactions

app = FastAPI(
    title="PFMS API",
    description="Personal Finance Management System — Prototype",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(transactions.router)
app.include_router(goals.router)
app.include_router(reports.router)
app.include_router(recommendations.router)


@app.get("/health")
def health():
    return {"status": "ok"}
