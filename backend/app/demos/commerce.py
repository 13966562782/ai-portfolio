from fastapi import APIRouter

from ..schemas import DemoError, DemoRequest, DemoResponse
from .pending import not_implemented

router = APIRouter()


@router.post("/commerce/demo", response_model=DemoResponse, responses={501: {"model": DemoError}}, tags=["commerce"])
async def run_commerce_demo(payload: DemoRequest) -> DemoResponse:
    """电商客服 Demo：在此接入实际业务逻辑。"""
    not_implemented("commerce")
