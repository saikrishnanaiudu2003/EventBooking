from app.common.utili import *
usersRouting=APIRouter()


@usersRouting.post("/generate_otp")
async def generate_otp(request: Request):
    data_status = {"response": 0, "result": "", "otpCheckId": ""}
    
    try:
        body = await request.json()
        mobile_number = body.get("phoneNumber")
        otp_reason = "User Login"

        # Validate phone number
        if not mobile_number or not validate_phone_number(mobile_number):
            data_status["result"] = "Invalid or missing phone number"
            return data_status

        # Generate OTP and send it
        otp_code = generate_random_otp()
        message = f"Your Verification Code is {otp_code}"
        print(otp_code)

        try:
            await send_otp(mobile_number, otp_code)
        except Exception as e:
            data_status["result"] = f"Error sending OTP: {str(e)}"
            return data_status

        # Record OTP in the database
        created_on = datetime.utcnow()
        otp_record = {
            "phoneNumber": mobile_number,
            "otpCode": str(otp_code),
            "otpReason": otp_reason,
            "attempts": 0,
            "status": 0,
            "createdOn": created_on,
        }
        result = await otp_collections.insert_one(otp_record)

        data_status["response"] = 1
        data_status["result"] = "OTP generated successfully"
        data_status["otpCheckId"] = str(result.inserted_id)

    except Exception as e:
        data_status["result"] = f"Error generating OTP: {str(e)}"

    return data_status


@usersRouting.post("/check_otp")
async def check_otp(request: Request):
    data_status = {"response": 0, "result": ""}
    
    try:
        body = await request.json()
        otp_check_id = body.get("otpCheckId")
        otp_code = body.get("otpCode")

        # Validate input
        if not otp_check_id or not otp_code:
            data_status["result"] = "Missing required fields"
            return data_status

        # Retrieve OTP record
        otp_record = await otp_collections.find_one({"_id": ObjectId(otp_check_id), "status": 0})
        if not otp_record:
            data_status["result"] = "OTP check ID not found or expired"
            return data_status

        # Check OTP validity
        otp_creation_time = otp_record["createdOn"]
        expiry_time = otp_creation_time + timedelta(seconds=60)

        if datetime.utcnow() > expiry_time:
            data_status["result"] = "OTP has expired"
            return data_status

        if otp_record["otpCode"] == otp_code:
            await otp_collections.update_one({"_id": ObjectId(otp_check_id)}, {"$set": {"status": 1}})
            data_status["response"] = 1
            data_status["result"] = "OTP verified successfully"
        else:
            data_status["result"] = "Invalid OTP code"

    except Exception as e:
        data_status["result"] = f"Error checking OTP: {str(e)}"

    return data_status


@usersRouting.post("/user_register")
async def register(request: Request):
    data_status = {"responseStatus": 0, "result": ""}

    try:
        body = await request.json()
        otp_check_id = body.get("otpCheckId")
        name = body.get("UserName")
        email = body.get("email")
        state = body.get("state")

        # Validate required fields
        if not otp_check_id or not name:
            data_status["result"] = "Required fields are missing"
            return data_status

        # Retrieve OTP record
        otp_record = await otp_collections.find_one({"_id": ObjectId(otp_check_id)})
        if not otp_record:
            data_status["result"] = "OTP record not found"
            return data_status

        otp_creation_time = otp_record["createdOn"]
        expiry_time = otp_creation_time + timedelta(seconds=60)

        if datetime.utcnow() > expiry_time:
            data_status["result"] = "OTP has expired"
            return data_status

        # Check if user already exists
        existing_user = await user_collection.find_one({"phoneNumber": otp_record["phoneNumber"]})
        if existing_user:
            data_status["responseStatus"] = 1
            data_status["result"] = "User already exists. Registration skipped."
            return data_status

        # Register new user
        user_data = {
            "UserName": name,
            "phoneNumber": otp_record["phoneNumber"],
            "isNewUser": True,
            "status": 0,
            "createdOn": datetime.utcnow(),
            "email": email,
            "state": state,
        }
        result = await user_collection.insert_one(user_data)
        data_status["responseStatus"] = 1
        data_status["result"] = "User registered successfully."
        data_status["userId"] = str(result.inserted_id)

    except Exception as e:
        data_status["result"] = f"Error registering user: {str(e)}"

    return data_status


@usersRouting.post("/user_login")
async def login(request: Request):
    data_status = {"responseStatus": 0, "result": ""}

    try:
        body = await request.json()
        otp_check_id = body.get("otpCheckId")
        mobile_number = body.get("mobileNumber")

        # Validate required fields
        if not otp_check_id or not mobile_number:
            data_status["result"] = "Required fields are missing"
            return data_status

        otp_record = await otp_collections.find_one({"_id": ObjectId(otp_check_id)})
        if not otp_record:
            data_status["result"] = "OTP record not found."
            return data_status

        if otp_record["status"] == 2:
            data_status["result"] = "OTP has already been used."
            return data_status

        if otp_record["status"] != 1:
            data_status["result"] = "OTP verification failed or expired."
            return data_status

        await otp_collections.update_one({"_id": ObjectId(otp_check_id)}, {"$set": {"status": 2}})

        # Check if user exists or create a new user
        existing_user = await user_collection.find_one({"phoneNumber": mobile_number})
        if existing_user:
            data_status.update({
                "responseStatus": 1,
                "userId": str(existing_user["_id"]),
                "userUniqueId": existing_user["userUniqueId"],
                "isNewUser": False,
                "result": "User logged in successfully.",
            })
        else:
            unique_id = f"{datetime.now().strftime('%Y%m%d%H%M%S')}{random.randint(100, 999)}"
            new_user = {
                "name": "",
                "phoneNumber": mobile_number,
                "userUniqueId": unique_id,
                "isNewUser": True,
                "createdOn": datetime.utcnow(),
            }
            result = await user_collection.insert_one(new_user)
            data_status.update({
                "responseStatus": 1,
                "userId": str(result.inserted_id),
                "userUniqueId": unique_id,
                "isNewUser": True,
                "result": "User registered successfully.",
            })

    except Exception as e:
        data_status["result"] = f"Error during login: {str(e)}"

    return data_status