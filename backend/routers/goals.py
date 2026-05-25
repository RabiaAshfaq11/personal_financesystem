from fastapi import APIRouter

from fixtures import GOALS

router = APIRouter(prefix="/goals", tags=["goals"])


@router.get("")
def list_goals():
    return GOALS
