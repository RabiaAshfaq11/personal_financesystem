from fastapi import APIRouter

from fixtures import (
    EXPENSES_BY_CATEGORY,
    MONTHLY_EXPENSES,
    MONTHLY_INCOME,
    MONTHLY_SAVINGS,
    MONTHLY_TREND,
)
from services.account_composite import build_sample_account_tree
from services.budgeting_strategy import BudgetingContext, FiftyThirtyTwentyStrategy

router = APIRouter(prefix="/reports", tags=["reports"])


@router.get("/summary")
def get_summary():
    account_tree = build_sample_account_tree()
    budgeting = BudgetingContext(FiftyThirtyTwentyStrategy())
    return {
        "income": MONTHLY_INCOME,
        "expenses": MONTHLY_EXPENSES,
        "savings": MONTHLY_SAVINGS,
        "by_category": EXPENSES_BY_CATEGORY,
        "monthly_trend": MONTHLY_TREND,
        "total_account_balance": account_tree.get_balance(),
        "budget_allocation": budgeting.compute_allocation(MONTHLY_INCOME),
    }
