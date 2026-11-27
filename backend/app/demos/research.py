from fastapi import APIRouter

from ..schemas import DemoError, DemoRequest, DemoResponse
from .pending import not_implemented

router = APIRouter()


@router.post("/research/demo", response_model=DemoResponse, responses={501: {"model": DemoError}}, tags=["research"])
async def run_research_demo(payload: DemoRequest) -> DemoResponse:
    """文本分类 Demo：在此接入实际业务逻辑。"""
    not_implemented("research")
