
from sqlalchemy import Column, BigInteger, String, Numeric, Boolean, ForeignKey
from app.db.database import Base


class Household(Base):
    __tablename__ = "households"

    id = Column(BigInteger, primary_key=True, index=True)

    community_id = Column(
        BigInteger,
        ForeignKey("communities.id", ondelete="CASCADE"),
        nullable=True
    )

    household_name = Column(String(150), nullable=False)
    monthly_units = Column(Numeric(10, 2), nullable=False)
    solar_installed = Column(Boolean, default=False)
