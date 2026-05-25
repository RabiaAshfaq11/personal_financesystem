"""State pattern — financial mode (stub for prototype)."""

from abc import ABC, abstractmethod


class UserFinancialState(ABC):
    @abstractmethod
    def get_recommendations_prompt(self) -> str:
        pass


class BudgetingState(UserFinancialState):
    def get_recommendations_prompt(self) -> str:
        return "Focus on reducing discretionary spending and tracking every expense."


class SavingsState(UserFinancialState):
    def get_recommendations_prompt(self) -> str:
        return "Prioritize building emergency fund and automating transfers to savings."


class InvestmentState(UserFinancialState):
    def get_recommendations_prompt(self) -> str:
        return "Consider diversified index funds and review asset allocation quarterly."
