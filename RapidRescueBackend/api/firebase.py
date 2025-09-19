import requests
import firebase_admin
from firebase_admin import credentials, auth as admin_auth
import os
from dotenv import load_dotenv

# Load environment variables from .env in the parent directory
load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))

FIREBASE_API_KEY = os.environ.get("Firebase_API_Key")
print("FIREBASE_API_KEY:", FIREBASE_API_KEY)

# Initialize Firebase Admin SDK (only once)
SERVICE_ACCOUNT_PATH = os.path.join(os.path.dirname(__file__), '..', 'rapidrescue-e4f73-firebase-adminsdk-fbsvc-2a1fb04354.json')
if not firebase_admin._apps:
    cred = credentials.Certificate(SERVICE_ACCOUNT_PATH)
    firebase_admin.initialize_app(cred)

def firebase_register(email, password):
    url = f"https://identitytoolkit.googleapis.com/v1/accounts:signUp?key={FIREBASE_API_KEY}"
    payload = {"email": email, "password": password, "returnSecureToken": True}
    resp = requests.post(url, json=payload)
    print("Firebase register response:", resp.json())  # Add this line for debugging
    return resp.json()

def firebase_login(email, password):
    url = f"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key={FIREBASE_API_KEY}"
    payload = {"email": email, "password": password, "returnSecureToken": True}
    resp = requests.post(url, json=payload)
    return resp.json()

def verify_id_token(id_token):
    """
    Verifies the Firebase ID token using the Admin SDK.
    Returns the decoded token if valid, else raises an exception.
    """
    return admin_auth.verify_id_token(id_token)
