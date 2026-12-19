from sqlalchemy import Column, BigInteger, String, DateTime, func
from app.db.database import Base


class Community(Base):
    __tablename__ = "communities"

    id = Column(BigInteger, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    city = Column(String(100), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())