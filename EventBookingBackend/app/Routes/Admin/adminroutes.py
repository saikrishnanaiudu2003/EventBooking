from app.common.utili import *



adminrouter=APIRouter()

@adminrouter.post('/register_admin', response_model=Admin)
async def register_admin(admin: Admin):
    try:
        print(f"Checking if email {admin.email} exists...")

        existing_admin = await admin_collection.find_one({'email': {'$regex': f'^{admin.email}$', '$options': 'i'}})
        
        if existing_admin:
            raise HTTPException(status_code=400, detail='Email already exists')

        final_hashed_password = hashed_password(admin.password)

        admin_data = {
            'userName': admin.userName,
            'email': admin.email,
            'password': final_hashed_password,
            'result': 0 
        }

        result = await admin_collection.insert_one(admin_data)
        
        admin.id = str(result.inserted_id)
        admin.result = 1  

        return admin
    
    except Exception as e:
        print(f"Error occurred: {str(e)}")  
        raise HTTPException(status_code=500, detail=str(e))

@adminrouter.post('/admin_login',response_model=Token)
async def admin_login(login_data:Login):
    try:
        admin=await admin_collection.find_one({'email':login_data.email})

        if not admin or not verify_password(login_data.password, admin['password']):
            raise HTTPException(status_code=400, detail='Invalid credentials')
 
        access_token_expires=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)

        access_token = create_access_token(
            data={"sub": str(admin['_id']), "email": admin['email']},
            expires_delta=access_token_expires
        )

        return {"access_token": access_token, "token_type": "bearer"}
    
    except Exception as e:
        print(f"Error occurred: {str(e)}")  
        raise HTTPException(status_code=500, detail=str(e))