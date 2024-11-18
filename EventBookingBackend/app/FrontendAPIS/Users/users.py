from app.common.utili import *
usersRouting=APIRouter()

@usersRouting.post("/generate_otp")
async def generate_otp(phone_number: PhoneNumberRequest):
    data_status = {"response": 0, "result": "", "otpCheckId": ""}
    mobile_number = phone_number.phoneNumber
    otp_reason = 'User Login'
    
    if not mobile_number:
        data_status["response"] = 1
        data_status["result"] = "Required fields are missing"
        return data_status

    try:
        otp_code = generate_random_otp()
        message = f"Your Verification Code is {otp_code}"
        try:
            # Use Twilio to send OTP
            await send_otp(mobile_number, otp_code)
        except Exception as e:
            print("Error sending OTP:", e)
            data_status['result'] = f"Error sending OTP: {str(e)}"
            return data_status
        
        created_on = datetime.utcnow()
        otp_record = {
            "phoneNumber": mobile_number,
            "otpCode": str(otp_code),
            "otpReason": otp_reason,
            "attempts": 0,
            "status": 0,  # Status 0 means OTP is not used
            "createdOn": created_on
        }
        print("otpRecord:", otp_record) 
        result = await otp_collections.insert_one(otp_record)
        print("Insert result:", result)  # Log the result
        data_status['otpCheckId'] = str(result.inserted_id)
        data_status["result"] = "OTP generated successfully"
        data_status["response"] = 1

    except Exception as e:
        print("Error generating OTP:", e)
        data_status["result"] = f"Unable to generate OTP: {str(e)}"
        return data_status
    return data_status


@usersRouting.post("/check_otp")
async def check_otp(otp_check_request: OtpCheckRequest):
    data_status = {"response": 0, "result": "", "otpCheckId": ""}
    otp_check_id = otp_check_request.otpCheckId
    otp_code = otp_check_request.otpCode
    
    try:
        # Retrieve the OTP record from the database using the otpCheckId
        otp_record = await otp_collections.find_one({"_id": ObjectId(otp_check_id), "status": 0})

        if otp_record:
            # Print the OTP record for debugging purposes
            print(f"Stored OTP: {otp_record['otpCode']}, Entered OTP: {otp_code}")
            
            # Check if the OTP has expired
            otp_creation_time = otp_record['createdOn']
            expiry_time = otp_creation_time + timedelta(seconds=60)  # OTP expires in 60 seconds

            if datetime.utcnow() > expiry_time:
                # OTP has expired
                data_status["result"] = "OTP has expired"
                return data_status

            # Check if the entered OTP matches the stored OTP
            if otp_record['otpCode'] == otp_code:
                # Update the status to 1 (used) after successful verification
                await otp_collections.update_one({"_id": ObjectId(otp_check_id)}, {"$set": {"status": 1}})
                data_status["response"] = 1
                data_status["result"] = "OTP verified successfully"
                data_status["otpCheckId"] = otp_check_id
            else:
                data_status["result"] = "Invalid OTP code"
        else:
            data_status["result"] = "OTP check ID not found or expired"

    except Exception as e:
        print("Error checking OTP:", e)
        data_status["result"] = f"Error checking OTP: {str(e)}"

    return data_status


@usersRouting.post("/user_register")
async def register(user_request: User):
    data_status = {"responseStatus": 0, "result": ""}
    otp_check_id = user_request.otpCheckId
    name = user_request.UserName
    
    if not otp_check_id or not name:
        data_status["result"] = "Required fields are missing!"
        return data_status
    
    try:
        # Retrieve OTP record
        otp_record = await otp_collections.find_one({"_id": ObjectId(otp_check_id)})
        
        print(f"OTP Record: {otp_record}")  # Log OTP record for debugging
        
        if not otp_record:
            data_status["result"] = "OTP record not found"
            return data_status

    
        
        # Check if OTP has expired (60 seconds expiry)
        otp_creation_time = otp_record['createdOn']
        expiry_time = otp_creation_time + timedelta(seconds=60)  # OTP expires in 60 seconds
        print(f"OTP created at: {otp_creation_time}, Expiry time: {expiry_time}, Current time: {datetime.utcnow()}")

        if datetime.utcnow() > expiry_time:
            data_status["result"] = "OTP has expired"
            return data_status

        # Check if user already exists
        existing_user = await user_collection.find_one({"phoneNumber": otp_record['phoneNumber']})

        if existing_user:
            data_status["responseStatus"] = 1
            data_status["result"] = "User already exists. Registration skipped."
            # Optionally, update existing user information
        else:
            # Register new user
            user_data = {
                "UserName": name,
                "phoneNumber": otp_record['phoneNumber'],
                "isNewuser": True,
                "status": 0,
                "createdOn": datetime.utcnow(),
                "email": user_request.email,
                "state": user_request.state
            }
            new_user_id = await user_collection.insert_one(user_data)
            data_status["responseStatus"] = 1
            data_status["result"] = "User registered successfully."
            data_status["userId"] = str(new_user_id.inserted_id)

    except Exception as e:
        print("Error during user registration:", e)
        data_status["result"] = "Unable to register user."

    return data_status


@usersRouting.post("/user_login", response_model=DataStatus)
async def login(otp_check_request: UserCheckRequest):
    data_status = {"responseStatus": 0, "result": ""}

    otp_check_id = otp_check_request.otpCheckId
    mobile_number = otp_check_request.mobileNumber
    
    if not otp_check_id or not mobile_number:
        data_status["result"] = "Required fields are missing!"
        return data_status

    try:
        # Fetch OTP record and validate it
        otp_record = await otp_collections.find_one({"_id": ObjectId(otp_check_id)})
        
        if not otp_record:
            data_status["result"] = "OTP record not found."
            return data_status

        # Check if the OTP status is not 1 (not verified or already used)
        if otp_record['status'] == 2:
            data_status["result"] = "OTP has already been used."
            return data_status
        elif otp_record['status'] != 1:
            data_status["result"] = "OTP verification failed or expired."
            return data_status
        
        # Mark OTP as used (status 2) after successful verification
        await otp_collections.update_one({"_id": ObjectId(otp_check_id)}, {"$set": {"status": 2}})

        # Check if the user already exists
        existing_user = await user_collection.find_one({"phoneNumber": mobile_number})
        if existing_user:
            # User exists, return user details
            isnewuser = existing_user.get("isNewUser", True)
            userId = str(existing_user["_id"])
            userUniqueId = existing_user["userUniqueId"]
            data_status["responseStatus"] = 1
            data_status["userId"] = userId
            data_status["userUniqueId"] = userUniqueId
            data_status["isNewUser"] = isnewuser
            data_status["result"] = "User logged in successfully."
        else:
            # New user, generate a unique ID and save the user
            now = datetime.now()
            unique_id_prefix = now.strftime("%Y%m%d%H%M")
            random_suffix = str(random.randint(0, 999)).zfill(3)
            user_unique_id = f"{unique_id_prefix}{random_suffix}"

            new_user = {
                "name": "",
                "phoneNumber": mobile_number,
                "userUniqueId": user_unique_id,
                "isNewUser": True,
                "otpCheckId": otp_check_id,
                "createdOn": datetime.utcnow(),
            }
            result = await user_collection.insert_one(new_user)

            if result.inserted_id:
                userId = str(result.inserted_id)
                userUniqueId = user_unique_id
                data_status["responseStatus"] = 1
                data_status["userId"] = userId
                data_status["userUniqueId"] = userUniqueId
                data_status["isNewUser"] = True
                data_status["result"] = "User registered successfully."
            else:
                data_status["result"] = "Failed to register user."

    except Exception as e:
        print("Error during login:", e)
        data_status["result"] = f"Unable to log in: {str(e)}"
    
    return data_status
