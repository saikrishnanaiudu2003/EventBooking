from app.common.utili import *
from typing import Optional



class Admin(BaseModel):
    id:str=None
    userName:str 
    email:EmailStr
    password:str
    result: int = 0 

class Login(BaseModel):
    email:EmailStr
    password:str

class Token(BaseModel):
    access_token: str
    token_type: str


class Eventpartner(BaseModel):
    eventpartnername:str
    phoneNumber:str
    email:EmailStr
    isNewPartner:bool = False
    status: int = 0
    state:str
    class Config:
        arbitrary_types_allowed = True  

class User(BaseModel):
    otpCheckId: str  # Add the otpCheckId field
    UserName: str
    gender: str
    phoneNumber: str
    email: EmailStr
    isNewuser: bool = False
    status: int = 0
    state: str
    createdOn: datetime = datetime.utcnow()  # Added createdOn timestamp

    class Config:
        arbitrary_types_allowed = True


class OtpCheckingAttempts(BaseModel):
    otpcheckingId: str
    otpCode: str
    otpAttempts: int = 0
    status: int = 0  # 0 = Pending, 1 = Valid, 2 = Expired
    createdOn: datetime = datetime.utcnow()  # Added createdOn timestamp
    updatedOn: Optional[datetime] = None  # Optionally track updates to the record
    


class PhoneNumberRequest(BaseModel):
    phoneNumber: str


class OtpCheckRequest(BaseModel):
    otpCheckId: str
    otpCode: str

class UserCheckRequest(BaseModel):
    otpCheckId: str
    mobileNumber: str
class DataStatus(BaseModel):
    responseStatus: int
    result: str
    userId: str = None
    userUniqueId: str = None
    isNewUser: bool = None