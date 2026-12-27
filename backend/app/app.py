from fastapi import FastAPI 
from fastapi.middleware.cors import CORSMiddleware
import pydantic as pd

class model(pd.BaseModel):
    first_name: str
    last_name : str | None =None 
    email : str
    password: str
    repassword : str
    

app=FastAPI()
origin=["http://127.0.0.1:5500","http://127.0.0.1:8000"]
app.add_middleware(CORSMiddleware,
                   allow_origins=origin,
                   allow_credentials=True,
                   allow_methods=["*"],
                   allow_headers=["*"])
@app.post("/signin")
def signup(obj : model):
    print(obj)
    return {"Message": "Received"}
