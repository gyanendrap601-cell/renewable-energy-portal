
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.energy_record import EnergyRecord
from app.schemas.energy_record import (
    EnergyRecordCreate,
    EnergyRecordResponse
)

router = APIRouter(
    prefix="/api/energy-records",
    tags=["Energy Records"]
)


@router.get("/", response_model=list[EnergyRecordResponse])
def get_energy_records(db: Session = Depends(get_db)):
    return db.query(EnergyRecord).order_by(EnergyRecord.id).all()


@router.post(
    "/",
    response_model=EnergyRecordResponse,
    status_code=201
)
def add_energy_record(
    record: EnergyRecordCreate,
    db: Session = Depends(get_db)
):
    new_record = EnergyRecord(
        household_id=record.household_id,
        month=record.month,
        energy_generated=record.energy_generated,
        money_saved=record.money_saved,
        carbon_reduced=record.carbon_reduced
    )

    db.add(new_record)
    db.commit()
    db.refresh(new_record)

    return new_record


@router.delete("/{record_id}")
def delete_energy_record(
    record_id: int,
    db: Session = Depends(get_db)
):
    record = db.query(EnergyRecord).filter(
        EnergyRecord.id == record_id
    ).first()

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Energy record not found"
        )

    db.delete(record)
    db.commit()

    return {
        "message": "Energy record deleted successfully",
        "id": record_id
    }
