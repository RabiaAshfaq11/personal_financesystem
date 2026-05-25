"""Strategy pattern — interchangeable budgeting rules."""

from abc import ABC, abstractmethod


class BudgetingStrategy(ABC):
    @abstractmethod
    def compute_allocation(self, income: float) -> dict[str, float]:
        pass


class FiftyThirtyTwentyStrategy(BudgetingStrategy):
    def compute_allocation(self, income: float) -> dict[str, float]:
        return {
            "needs": round(income * 0.50, 2),
            "wants": round(income * 0.30, 2),
            "savings": round(income * 0.20, 2),
        }


class ZeroBasedStrategy(BudgetingStrategy):
    def compute_allocation(self, income: float) -> dict[str, float]:
        lines = {
            "housing": round(income * 0.28, 2),
            "groceries": round(income * 0.12, 2),
            "transport": round(income * 0.08, 2),
            "utilities": round(income * 0.05, 2),
            "dining": round(income * 0.07, 2),
            "entertainment": round(income * 0.05, 2),
            "savings": round(income * 0.25, 2),
            "misc": round(income * 0.10, 2),
        }
        total = sum(lines.values())
        if total != income:
            lines["savings"] = round(lines["savings"] + (income - total), 2)
        return lines


class BudgetingContext:
    def __init__(self, strategy: BudgetingStrategy | None = None):
        self._strategy = strategy or FiftyThirtyTwentyStrategy()

    def set_strategy(self, strategy: BudgetingStrategy) -> None:
        self._strategy = strategy

    def compute_allocation(self, income: float) -> dict[str, float]:
        return self._strategy.compute_allocation(income)
