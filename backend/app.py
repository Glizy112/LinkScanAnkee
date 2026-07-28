from flask import Flask, request
from flask_cors import CORS
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash
import json
from datetime import datetime
from services.ingestion import validate_url
from services.heuristics import (
    calculate_entropy,
    check_brand,
    check_ssl,
    check_domain_age,
    check_security_headers,
    scan_html,
    detect_login_form,
    detect_external_form,
    detect_hidden_iframe,
    detect_meta_refresh,
    calculate_risk_score,
    calculate_severity
)
# from services.ai_explainer import generate_explanation
from services.ai_explainer import generate_explanation
app = Flask(__name__)
CORS(app)
@app.route("/")
def home():
    return "Hello! Backend is working."
@app.route("/signup", methods=["POST"])
def signup():

    data = request.get_json()

    name = data["name"]
    email = data["email"]
    password = data["password"]

    hashed_password = generate_password_hash(password)

    try:
        connection = sqlite3.connect("users.db")
        cursor = connection.cursor()

        cursor.execute(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            (name, email, hashed_password)
        )

        connection.commit()
        connection.close()

        return {
            "status": "success",
            "message": "User registered successfully"
        }

    except sqlite3.IntegrityError:
        return {
            "status": "error",
            "message": "Email already exists"
        }
@app.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    email = data["email"]
    password = data["password"]

    connection = sqlite3.connect("users.db")
    cursor = connection.cursor()

    cursor.execute(
        "SELECT id, name, email, password FROM users WHERE email=?",
        (email,)
    )

    user = cursor.fetchone()
    connection.close()

    if user is None:
        return {
            "status": "error",
            "message": "Invalid email or password"
        }

    if check_password_hash(user[3], password):

        return {
            "status": "success",
            "message": "Login successful",
            "user": {
                "id": user[0],
                "name": user[1],
                "email": user[2]
            }
        }

    return {
        "status": "error",
        "message": "Invalid email or password"
    }

@app.route("/validate", methods=["POST"])
def validate():
    data = request.get_json()
    url = data["url"]

    result = validate_url(url)

    if result["status"] != "success":
        return result, 200
    
    entropy = calculate_entropy(result["canonical_url"])
    brand = check_brand(result["canonical_url"])
    ssl_result = check_ssl(result["canonical_url"])
    domain_age = check_domain_age(result["canonical_url"]) 
    security = check_security_headers(result["canonical_url"])
    html = scan_html(result["canonical_url"])
    login = detect_login_form(result["canonical_url"])
    external = detect_external_form(result["canonical_url"])
    iframe = detect_hidden_iframe(result["canonical_url"])
    meta = detect_meta_refresh(result["canonical_url"])
    login = detect_login_form(result["canonical_url"])
    result["entropy"] = entropy
    result["brand_check"] = brand
    
    result.update(ssl_result)
    result.update(domain_age)
    result.update(security)  
    
    result.update(login)
    result.update(external)
    result.update(iframe)
    result.update(meta)
    risk = calculate_risk_score(result)
    result.update(risk)
        
    severity = calculate_severity(result["risk_score"])
    result.update(severity)
    # result["ai_explanation"] = generate_explanation(result)
    result["ai_explanation"] = generate_explanation(result)
    print(result)
        # Save scan history
    try:
        try:
            with open("scan_history.json", "r") as file:
                history = json.load(file)
        except (FileNotFoundError or json.JSONDecodeError):
            history = []

        # Remove old record if URL already exists
        history = [item for item in history if item["url"] != url]

        history.append({
            "url": url,
            "risk_score": result["risk_score"],
            "severity": result["severity"],
            "scan_time": datetime.now().strftime("%d-%m-%Y %H:%M:%S")
        })

        with open("scan_history.json", "w") as file:
            json.dump(history, file, indent=4)
            return result
    
    except Exception as e:
        print(f"History Logging Error: {str(e)}")
    
    return result, 200


@app.route("/history", methods=["GET"])
def history():

        try:
            with open("scan_history.json", "r") as file:
                history = json.load(file)

            return history[::-1]

        except:
            return []
@app.route("/clear-history", methods=["POST"])
def clear_history():

        with open("scan_history.json", "w") as file:
            json.dump([], file)

        return {
        "message": "History cleared successfully"
    }
if __name__ == "__main__":
    app.run(debug=True)