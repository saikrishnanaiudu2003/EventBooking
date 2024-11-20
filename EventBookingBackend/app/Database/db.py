from app.common.utili import *
from motor.motor_asyncio import AsyncIOMotorClient
import certifi



client =AsyncIOMotorClient('mongodb+srv://myAtlasDBUser:Sai123@myatlasclusteredu.qifwasp.mongodb.net/Eventmanagment?retryWrites=true&w=majority',tlsCAfile=certifi.where())

db=client['Eventmanagment']
admin_db=db['Admin']
event_db=db['Events']
event_partner_db=db['EventPart']
otp=db['otp_checks']
user=db['users']


admin_collection=admin_db
event_collection=event_db
event_partner_collection=event_partner_db
otp_collections=otp
user_collection=user


