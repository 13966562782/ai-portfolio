from fastapi import APIRouter

from ..schemas import DemoError, DemoRequest, DemoResponse
from .pending import not_implemented

router = APIRouter()


@router.post("/hospital/demo", response_model=DemoResponse, responses={501: {"model": DemoError}}, tags=["hospital"])
async def run_hospital_demo(payload: DemoRequest) -> DemoResponse:
    """医疗智能体 Demo：在此接入实际业务逻辑。"""
    not_implemented("hospital")
