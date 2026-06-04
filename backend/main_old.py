import uvicorn 
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List


class Item(BaseModel):
    name: str
    price: float
    quantity: int

class Items(BaseModel):
    items: List[Item]

app = FastAPI()

@app.get("/")
def read_root():
    return {"Hello": "World"}

origins=[
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

memory_db: List[Item] = []

@app.get("/items", response_model=List[Item])
def get_items():
    return memory_db

@app.post("/items", response_model=Item)
def create_item(item: Item):
    memory_db.append(item)
    return item

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)