"""Hardcoded financial data for the PFMS prototype."""

MONTHLY_INCOME = 8500.00
MONTHLY_EXPENSES = 5420.50
MONTHLY_SAVINGS = MONTHLY_INCOME - MONTHLY_EXPENSES

TRANSACTIONS = [
    {"id": 1, "date": "2025-05-01", "description": "Monthly Salary", "amount": 8500.00, "category": "Income"},
    {"id": 2, "date": "2025-05-02", "description": "Whole Foods Market", "amount": -127.45, "category": "Groceries"},
    {"id": 3, "date": "2025-05-03", "description": "Uber Ride", "amount": -24.50, "category": "Transport"},
    {"id": 4, "date": "2025-05-04", "description": "Netflix Subscription", "amount": -15.99, "category": "Entertainment"},
    {"id": 5, "date": "2025-05-05", "description": "Chipotle", "amount": -18.75, "category": "Dining"},
    {"id": 6, "date": "2025-05-06", "description": "Electric Bill", "amount": -142.00, "category": "Utilities"},
    {"id": 7, "date": "2025-05-07", "description": "Starbucks", "amount": -8.50, "category": "Dining"},
    {"id": 8, "date": "2025-05-08", "description": "Target", "amount": -89.30, "category": "Shopping"},
    {"id": 9, "date": "2025-05-09", "description": "Gas Station", "amount": -52.00, "category": "Transport"},
    {"id": 10, "date": "2025-05-10", "description": "Olive Garden", "amount": -67.20, "category": "Dining"},
    {"id": 11, "date": "2025-05-12", "description": "Gym Membership", "amount": -49.99, "category": "Health"},
    {"id": 12, "date": "2025-05-14", "description": "Amazon", "amount": -156.80, "category": "Shopping"},
    {"id": 13, "date": "2025-05-15", "description": "Rent Payment", "amount": -2200.00, "category": "Housing"},
    {"id": 14, "date": "2025-05-18", "description": "Trader Joe's", "amount": -98.40, "category": "Groceries"},
    {"id": 15, "date": "2025-05-20", "description": "Spotify", "amount": -10.99, "category": "Entertainment"},
]

GOALS = [
    {
        "id": 1,
        "name": "Emergency Fund",
        "target": 15000.00,
        "current": 9200.00,
        "deadline": "2025-12-31",
    },
    {
        "id": 2,
        "name": "Vacation 2025",
        "target": 5000.00,
        "current": 2800.00,
        "deadline": "2025-08-15",
    },
    {
        "id": 3,
        "name": "New Laptop",
        "target": 2000.00,
        "current": 1450.00,
        "deadline": "2025-06-30",
    },
]

EXPENSES_BY_CATEGORY = {
    "Housing": 2200.00,
    "Groceries": 425.85,
    "Dining": 94.45,
    "Transport": 76.50,
    "Shopping": 246.10,
    "Utilities": 142.00,
    "Entertainment": 26.98,
    "Health": 49.99,
}

MONTHLY_TREND = [
    {"month": "Jan", "income": 8200, "expenses": 5100, "savings": 3100},
    {"month": "Feb", "income": 8200, "expenses": 4950, "savings": 3250},
    {"month": "Mar", "income": 8500, "expenses": 5200, "savings": 3300},
    {"month": "Apr", "income": 8500, "expenses": 5350, "savings": 3150},
    {"month": "May", "income": 8500, "expenses": 5420, "savings": 3080},
]
