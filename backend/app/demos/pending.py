from typing import NoReturn

from fastapi import HTTPException


def not_implemented(project_id: str) -> NoReturn:
    raise HTTPException(
        status_code=501,
        detail={
            "code": "DEMO_NOT_IMPLEMENTED",
            "message": "该项目的 Demo 正在开发中，暂未开放在线体验。",
            "project_id": project_id,
        },
    )
