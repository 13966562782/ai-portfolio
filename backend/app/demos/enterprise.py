from fastapi import APIRouter

from ..schemas import DemoError, DemoRequest, DemoResponse
from .pending import not_implemented

router = APIRouter()


@router.post("/enterprise/demo", response_model=DemoResponse, responses={501: {"model": DemoError}}, tags=["enterprise"])
async def run_enterprise_demo(payload: DemoRequest) -> DemoResponse:
    """企业知识库 Demo：在此接入实际业务逻辑。"""
    not_implemented("enterprise")
