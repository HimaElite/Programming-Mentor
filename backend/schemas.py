from typing import List, Literal, Optional
from pydantic import BaseModel, Field


class Turn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., max_length=10000)


class HypothesisItem(BaseModel):
    id: str
    title: str
    explanation: str
    likelihood: Literal["High", "Medium", "Low"] = "Medium"


class DiagnosticProbe(BaseModel):
    description: str
    code_to_run: str
    what_to_look_for: str


class DebugRequest(BaseModel):
    code: str = Field(..., max_length=25000, description="Python code submitted by the student")
    error: Optional[str] = Field(default="", max_length=10000, description="Error message or traceback")
    level: int = Field(default=1, ge=1, le=4, description="Assistance Level (1 to 4)")
    history: List[Turn] = Field(default_factory=list, description="Conversation history turns")
    message: Optional[str] = Field(default=None, max_length=4000, description="Optional extra message")
    selected_hypothesis: Optional[str] = Field(default=None, description="Hypothesis ID chosen by student")
    language: Optional[str] = Field(default="en", description="UI/response language preference ('en' or 'ar')")


class ChatRequest(BaseModel):
    message: str = Field(..., max_length=4000, description="User follow-up message")
    code: Optional[str] = Field(default="", max_length=25000)
    error: Optional[str] = Field(default="", max_length=10000)
    level: int = Field(default=1, ge=1, le=4)
    history: List[Turn] = Field(default_factory=list)
    language: Optional[str] = Field(default="en", description="UI/response language preference ('en' or 'ar')")


class DebugResponse(BaseModel):
    reply: str
    hypotheses: List[HypothesisItem] = Field(default_factory=list)
    probe: Optional[DiagnosticProbe] = None
    level: int
    status: str = "success"


class HealthResponse(BaseModel):
    status: str
    model: str
    provider: str
