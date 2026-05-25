from fastapi import APIRouter

from fixtures import TRANSACTIONS

router = APIRouter(prefix="/transactions", tags=["transactions"])


@router.get("")
def list_transactions():
    return TRANSACTIONS
