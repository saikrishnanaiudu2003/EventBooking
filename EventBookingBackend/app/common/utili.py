from fastapi import FastAPI
import jwt
from datetime import datetime, timedelta
from fastapi import HTTPException, Depends,APIRouter,status,Request
from fastapi.security import OAuth2PasswordBearer
from passlib.context import CryptContext
import os
from dotenv import load_dotenv
from pydantic import BaseModel, Field,EmailStr
from bson import ObjectId
from pymongo import MongoClient
from app.models.models import *
import bcrypt
from typing import Union
from app.Database.db import admin_collection,event_collection,event_partner_collection,otp_collections,user_collection
from motor.motor_asyncio import AsyncIOMotorClient
from bson.objectid import ObjectId
import random
from twilio.rest import Client
import os
import requests
import traceback
import pymongo

from fastapi.middleware.cors import CORSMiddleware
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import smtplib







SECREAT_KEY="EVENTSKEY"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=30

def generate_random_otp() -> int:
    return random.randint(100000, 999999)

TWILIO_ACCOUNT_SID = os.getenv('TWILIO_ACCOUNT_SID', 'your_twilio_account_sid')
TWILIO_AUTH_TOKEN = os.getenv('TWILIO_AUTH_TOKEN', 'your_twilio_auth_token')
TWILIO_PHONE_NUMBER = os.getenv('TWILIO_PHONE_NUMBER', 'your_twilio_phone_number')

# Initialize Twilio client
client = Client("ACe4437d0d81fffb8dedd1a5cf9cc05323", "d3ebe5158a1f60e6dc1ec7d505949f9d")
async def send_otp(mobile_number: str, otp_code: str):
    """
    Sends OTP to the user's phone number using Twilio SMS service.
    """
    try:
        message = client.messages.create(
            body=f"Your Verification Code is {otp_code}",
            from_='+14243534550',  # Your Twilio number
            to="+918074743506"  # The user's phone number
        )
        print(f"OTP sent successfully to {mobile_number}. Message SID: {message.sid}")
    except Exception as e:
        raise Exception(f"Error sending OTP with Twilio: {str(e)}")


pwd_context = CryptContext(schemes=['bcrypt'],deprecated='auto')

def validate_phone_number(phone_number):
    """Utility to validate a phone number."""
    return phone_number.isdigit() and len(phone_number) == 10

#Hasing Password
def hashed_password(password:str) -> str:
    print("hashed_password")
    return pwd_context.hash(password)

#Verify Password

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)



def create_access_token(data:dict,expires_delta:Union[timedelta,None]=None)->str:
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({'exp': expire})
    encoded_jwt = jwt.encode(to_encode, SECREAT_KEY, algorithm=ALGORITHM)
    return encoded_jwt



#random otp generate code

