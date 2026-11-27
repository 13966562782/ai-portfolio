from pydantic import BaseModel, Field, field_validator


class DemoRequest(BaseModel):
    input: str = Field(min_length=1, max_length=4000)

    @field_validator("input")
    @classmethod
    def strip_input(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("输入不能为空")
        return value.strip()


class DemoResponse(BaseModel):
    project_id: str
    output: str


class DemoErrorDetail(BaseModel):
    code: str
    message: str
    project_id: str


class DemoError(BaseModel):
    detail: DemoErrorDetail
