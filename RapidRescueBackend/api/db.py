import sqlite3

DB_PATH = "users.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    # Users table
    c.execute('''CREATE TABLE IF NOT EXISTS users (
                    email TEXT PRIMARY KEY
                )''')
    # Profiles table
    c.execute('''CREATE TABLE IF NOT EXISTS profiles (
                    email TEXT PRIMARY KEY,
                    full_name TEXT,
                    phone TEXT,
                    blood_group TEXT,
                    emergency_contact TEXT,
                    address TEXT,
                    FOREIGN KEY(email) REFERENCES users(email)
                )''')
    conn.commit()
    conn.close()

def save_user(email):
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("INSERT OR IGNORE INTO users (email) VALUES (?)", (email,))
    conn.commit()
    conn.close()

def get_user_by_email(email):
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("SELECT email FROM users WHERE email=?", (email,))
    user = c.fetchone()
    conn.close()
    return user

def save_profile(email, full_name, phone, blood_group, emergency_contact, address):
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('''INSERT OR REPLACE INTO profiles 
                 (email, full_name, phone, blood_group, emergency_contact, address)
                 VALUES (?, ?, ?, ?, ?, ?)''',
              (email, full_name, phone, blood_group, emergency_contact, address))
    conn.commit()
    conn.close()

def get_profile(email):
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("SELECT * FROM profiles WHERE email=?", (email,))
    profile = c.fetchone()
    conn.close()
    return profile

init_db()
