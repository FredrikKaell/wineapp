# pylint: disable=import-error
from datetime import datetime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import Integer, String, DateTime, Float, func, ForeignKey
from config.database import Base
from typing import List

class Review(Base):
    __tablename__ = "review"

    # Fields
    id : Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    author_id : Mapped[int] = mapped_column(ForeignKey("author.id"), nullable=False)
    country : Mapped[str] = mapped_column(String, nullable=False)
    region : Mapped[str] = mapped_column(String)
    wine_type : Mapped[str] = mapped_column(String, nullable=False)
    wine_name : Mapped[str] = mapped_column(String, nullable=False)
    rating : Mapped[float] = mapped_column(Float, nullable=False)
    comment : Mapped[String] = mapped_column(String)
    created_at : Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    # Relationships
    grapes : Mapped[List["ReviewGrape"]] = relationship(
        back_populates="review",
        cascade="all, delete-orphan"
    )

    author : Mapped["Author"] = relationship(
        back_populates="reviews"
    )

    @property
    def grape_names(self) -> List[str]:
        return[g.grape_name for g in self.grapes]

    @property
    def author_name(self) -> str:
        return self.author.name

class ReviewGrape(Base):
    __tablename__ = "review_grape"

    index : Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    review_id : Mapped[int] = mapped_column(
        ForeignKey("review.id"),
        nullable=False
    )

    grape_name : Mapped[str] = mapped_column(String, nullable=False)

    review : Mapped["Review"] = relationship(back_populates="grapes")

class Author(Base):
    __tablename__ = "author"

    # Fields
    id : Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name : Mapped[str] = mapped_column(String, nullable=False, unique=True)

    # Relationships
    reviews : Mapped[List["Review"]] = relationship(
        back_populates="author"
    )