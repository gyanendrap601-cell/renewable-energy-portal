
from pydantic import BaseModel, Field, ConfigDict


class EnergyRecordCreate(BaseModel):
    household_id: int = Field(gt=0)
    month: str = Field(min_length=1, max_length=20)
    energy_generated: float = Field(ge=0)
    money_saved: float = Field(ge=0)
    carbon_reduced: float = Field(ge=0)


class EnergyRecordResponse(BaseModel):
    id: int
    household_id: int
    month: str
    energy_generated: float
    money_saved: float
    carbon_reduced: float

    model_config = ConfigDict(from_attributes=True)
