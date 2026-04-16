# pylint: disable=import-error
from fastapi import APIRouter, Depends
from schemas.reviews import AuthorResponse, AddAuthor
from sqlalchemy.orm import Session
from config.database import get_db
from models.reviews import Author

router = APIRouter(prefix="/misc", tags=["misc"])

@router.get("/all_authors", response_model=list[AuthorResponse])
def get_all_authors(db : Session = Depends(get_db)):
    authors = db.query(Author).all()
    
    return authors


@router.post("/add-author")
def add_author(author_data : AddAuthor, db : Session = Depends(get_db)):
    author = Author(
        name = author_data.author_name
    )
    
    db.add(author)
    db.commit()
    db.refresh(author)