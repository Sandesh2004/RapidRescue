from fastapi import APIRouter, HTTPException
from schemas.user import UserRegister, UserLogin, ProfileCreate
from .firebase import firebase_register, firebase_login
from .db import save_user, get_user_by_email, save_profile, get_profile

router = APIRouter()

@router.post("/register")
async def register(user: UserRegister):
    firebase_resp = firebase_register(user.email, user.password)
    if not firebase_resp.get("idToken"):
        raise HTTPException(status_code=400, detail="Firebase registration failed")
    save_user(user.email)
    return {"message": "User registered successfully"}

@router.post("/login")
async def login(user: UserLogin):
    firebase_resp = firebase_login(user.email, user.password)
    if not firebase_resp.get("idToken"):
        raise HTTPException(status_code=400, detail="Invalid credentials")

    db_user = get_user_by_email(user.email)
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found in local DB")

    # Check if profile exists
    profile = get_profile(user.email)
    profile_created = profile is not None

    return {
        "message": "Login successful",
        "idToken": firebase_resp["idToken"],
        "user": {
            "email": user.email,
            "profileCreated": profile_created
        }
    }

@router.post("/createProfile")
async def create_profile(profile: ProfileCreate):
    user = get_user_by_email(profile.email)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    save_profile(
        profile.email,
        profile.full_name,
        profile.phone,
        profile.blood_group,
        profile.emergency_contact,
        profile.address
    )
    return {"message": "Profile saved successfully"}

@router.get("/profiles/{email}")
async def get_user_profile(email: str):
    profile = get_profile(email)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    return {
        "email": profile[0],
        "full_name": profile[1],
        "phone": profile[2],
        "blood_group": profile[3],
        "emergency_contact": profile[4],
        "address": profile[5]
    }
