from app.common.utili import *
from app.Routes.Admin.adminroutes import adminrouter
from app.FrontendAPIS.Users.users import usersRouting



app = FastAPI() 

origins = [
    "http://localhost:5173",  
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],  
)

@app.get("/")
async def root():
    return {"message": "Hello, world!"}

app.include_router(adminrouter,prefix='/admin')
app.include_router(usersRouting,prefix='/user')

# Include your routers if necessary
# from app.routers import user, admin, event
# app.include_router(user.router)
# app.include_router(admin.router)
# app.include_router(event.router)
