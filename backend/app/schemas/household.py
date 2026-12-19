
from pydantic import BaseModel, Field, ConfigDict


class HouseholdCreate(BaseModel):
    household_name: str = Field(min_length=1, max_length=150)
    monthly_units: float = Field(gt=0)
    solar_installed: bool = False
    community_id: int | None = None


class HouseholdResponse(BaseModel):
    id: int
    community_id: int | None
    household_name: str
    monthly_units: float
    solar_installed: bool

    model_config = ConfigDict(from_attributes=True)
