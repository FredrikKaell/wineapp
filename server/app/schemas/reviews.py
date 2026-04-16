# pylint: disable=import-error
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional

class ReviewGrapeCreate(BaseModel):
    grape_name: str

class ReviewGrapeResponse(BaseModel):
    grape_name: str
    model_config = ConfigDict(from_attributes=True)
    
class ReviewCreate(BaseModel):
    """_summary_

    Args:
        BaseModel (_type_): _description_
    """
    author : str
    country : str
    region : Optional[str] = None
    wine_type : str
    wine_name : str
    rating : float
    comment : Optional[str] = None
    grapes : List[str] = []

class ReviewResponse(BaseModel):
    id : int
    author_name : str
    wine_name : str
    country : str
    region : str
    grape_names: List[str] = []
    wine_type : str
    rating : float
    comment : str
    created_at : datetime

    model_config = ConfigDict(from_attributes=True)

class AuthorResponse(BaseModel):
    id : int
    name : str
    
class ReviewUpdate(BaseModel):
    country : Optional[str] = None
    region : Optional[str] = None
    wine_type : Optional[str] = None
    wine_name : Optional[str] = None
    rating : Optional[float] = None
    comment : Optional[str] = None
    grapes : List[str] = []

class AddAuthor(BaseModel):
    author_name : str