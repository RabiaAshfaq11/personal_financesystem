from fastapi import APIRouter

from services.recommendation_service import RecommendationService

router = APIRouter(prefix="/recommendations", tags=["recommendations"])
_service = RecommendationService()


@router.post("")
def get_recommendations():
    tips = _service.get_tips()
    return {"tips": tips}
