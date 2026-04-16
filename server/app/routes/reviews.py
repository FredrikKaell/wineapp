# pylint: disable=import-error
from fastapi import APIRouter, Depends, HTTPException
from schemas.reviews import ReviewResponse, ReviewCreate, ReviewUpdate
from sqlalchemy.orm import Session
from config.database import get_db
from models.reviews import Review, ReviewGrape, Author


router = APIRouter(prefix="/review", tags=["reviews"])

@router.post("/create", response_model=ReviewResponse, status_code=201)
def create_review(review_data : ReviewCreate, db : Session = Depends(get_db)):
    author = db.query(Author).filter(
        Author.name == review_data.author
    ).first()

    review = Review(
        author_id = author.id,
        country = review_data.country,
        region = review_data.region,
        wine_type = review_data.wine_type,
        wine_name = review_data.wine_name,
        rating = review_data.rating,
        comment = review_data.comment,
        grapes = [
            ReviewGrape(grape_name = g) for g in review_data.grapes
        ]
    )

    db.add(review)
    db.commit()
    db.refresh(review)
    return review


@router.get("/all", response_model=list[ReviewResponse])
def get_all_reviews(db : Session = Depends(get_db)):
    reviews = db.query(Review).all()

    return reviews

@router.patch("/edit/{id}")
def update_review(
    id: int,
    review_update: ReviewUpdate,
    db: Session = Depends(get_db)
):
    review = db.query(Review).filter(Review.id == id).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review hittades inte")

    update_data = review_update.dict(exclude_unset=True)  # ✅ Nytt variabelnamn

    if "grapes" in update_data:
        review.grapes = [ReviewGrape(grape_name=g) for g in update_data.pop("grapes")]

    for key, value in update_data.items():
        setattr(review, key, value)

    db.commit()
    db.refresh(review)
    return review

@router.get("/{id}", response_model=ReviewResponse)
def get_single_review(id : int, db : Session = Depends(get_db)):
    review = db.query(Review).filter(
        Review.id == id
    ).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review hittades inte")
    return review

@router.delete("/{id}")
def delete_single_review(id : int, db : Session = Depends(get_db) ):
    review = db.query(Review).filter(
        Review.id == id
    ).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review hittades inte")
    db.delete(review)
    db.commit()
    
