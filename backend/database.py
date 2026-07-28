import sqlite3
import libsql
import os

url = "libsql://users-glizy112.aws-us-west-2.turso.io"
# connection = sqlite3.connect("users.db")
db_url = os.getenv("DATABASE_URL")
db_access = os.getenv("DB_TOKEN")
connection = libsql.connect(db_url, auth_token = db_access)

cursor = connection.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
)
""")

connection.commit()
connection.close()

print("Connected and Users database created successfully.")