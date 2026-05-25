"""Singleton pattern — DB connection (stub for prototype)."""


class _MockEngine:
    """Placeholder engine returned until SQLAlchemy is wired."""

    connected = False

    def connect(self):
        self.connected = True
        return self

    def execute(self, _query: str):
        return []


class DatabaseConnection:
    """Single shared database connection instance (mock in prototype)."""

    _instance: "DatabaseConnection | None" = None

    def __init__(self):
        if DatabaseConnection._instance is not None:
            raise RuntimeError("Use DatabaseConnection.get_instance()")
        self._engine = _MockEngine()

    @classmethod
    def get_instance(cls) -> "DatabaseConnection":
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance

    def get_engine(self):
        return self._engine
