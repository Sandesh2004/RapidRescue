from pydantic import BaseModel, EmailStr

class UserRegister(BaseModel):
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str
    
class ProfileCreate(BaseModel):
    email: EmailStr
    full_name: str
    phone: str
    blood_group: str
    emergency_contact: str
    address: str
