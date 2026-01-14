from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import content, orders, auth, admin

app = FastAPI(title="Developer Portfolio API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # изменить на фронтенд при деплое
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(content.router, prefix="/api/content", tags=["Content"])
app.include_router(orders.router, prefix="/api/orders", tags=["Orders"])
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin"])
