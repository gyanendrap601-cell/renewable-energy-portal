
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.household import Household
from app.schemas.household import HouseholdCreate, HouseholdResponse

router = APIRouter(
    prefix="/api/households",
    tags=["Households"]
)


@router.get("/", response_model=list[HouseholdResponse])
def get_households(db: Session = Depends(get_db)):
    return db.query(Household).order_by(Household.id).all()


@router.post("/", response_model=HouseholdResponse, status_code=201)
def add_household(
    household: HouseholdCreate,
    db: Session = Depends(get_db)
):
    new_household = Household(
        household_name=household.household_name.strip(),
        monthly_units=household.monthly_units,
        solar_installed=household.solar_installed,
        community_id=household.community_id
    )

    db.add(new_household)
    db.commit()
    db.refresh(new_household)

    return new_household


@router.delete("/{household_id}")
def delete_household(
    household_id: int,
    db: Session = Depends(get_db)
):
    household = db.query(Household).filter(
        Household.id == household_id
    ).first()

    if not household:
        raise HTTPException(
            status_code=404,
            detail="Household not found"
        )

    db.delete(household)
    db.commit()

    return {
        "message": "Household deleted successfully",
        "id": household_id
    }
