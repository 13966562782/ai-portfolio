from fastapi import APIRouter

from ..schemas import DemoError, DemoRequest, DemoResponse
from .pending import not_implemented

router = APIRouter()


@router.post("/herbs/demo", response_model=DemoResponse, responses={501: {"model": DemoError}}, tags=["herbs"])
async def run_herbs_demo(payload: DemoRequest) -> DemoResponse:
    """中医药图谱 Demo：在此接入实际业务逻辑。"""
    not_implemented("herbs")
