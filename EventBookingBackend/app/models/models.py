from app.common.utili import *
from typing import Optional



class Admin(BaseModel):
    id:str=None
    userName:str 
    email:str
    password:str
    result: int = 0 

class Login(BaseModel):
    email:str
    password:str

class Token(BaseModel):
    access_token: str
    token_type: str


class Eventpartner(BaseModel):
    otpCheckId: str
    eventpartnername:str
    phoneNumber:str
    email:EmailStr
    isNewPartner:bool = False
    status: int = 0
    state:str
    class Config:
        arbitrary_types_allowed = True  

class User(BaseModel):
    otpCheckId: str
    UserName: str
    gender: str
    phoneNumber: str
    email: str
    isNewuser: bool = False
    status: int = 0
    state: str
    createdOn: datetime = datetime.utcnow()  

    class Config:
        arbitrary_types_allowed = True


class OtpCheckingAttempts(BaseModel):
    otpcheckingId: str
    otpCode: str
    otpAttempts: int = 0
    status: int = 0  
    createdOn: datetime = datetime.utcnow() 
    updatedOn: Optional[datetime] = None  
    