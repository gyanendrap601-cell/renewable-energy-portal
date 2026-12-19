
from sqlalchemy import Column, BigInteger, String, Numeric, ForeignKey
from app.db.database import Base


class EnergyRecord(Base):
    __tablename__ = "energy_records"

    id = Column(
        BigInteger,
        primary_key=True,
        index=True
    )

    household_id = Column(
        BigInteger,
        ForeignKey("households.id", ondelete="CASCADE"),
        nullable=False
    )

    month = Column(String(20), nullable=False)

    energy_generated = Column(
        Numeric(12, 2),
        nullable=False
    )

    money_saved = Column(
        Numeric(12, 2),
        nullable=False
    )

    carbon_reduced = Column(
        Numeric(12, 2),
        nullable=False
    )
