import math
import requests
import Levenshtein
import ssl
import socket
import whois
from datetime import datetime
from collections import Counter
from urllib.parse import urlparse
from bs4 import BeautifulSoup
from urllib.parse import urlparse

def calculate_entropy(text):
    counter = Counter(text)
    length = len(text)

    entropy = 0

    for count in counter.values():
        probability = count / length
        entropy -= probability * math.log2(probability)

    return round(entropy, 2)


def check_brand(url):
    parsed = urlparse(url)
    domain = parsed.netloc.replace("www.", "")

    brands = [
        "google.com",
        "facebook.com",
        "amazon.com",
        "microsoft.com",
        "apple.com"
    ]

    for brand in brands:

        distance = Levenshtein.distance(domain, brand)
        print("Domain:", domain)
        print("Brand:", brand)
        print("Distance:", distance)

        if distance == 0:
            return {
                "brand": brand,
                "impersonation": False
            }

        elif distance <= 2:
            return {
                "brand": brand,
                "impersonation": True
            }

    return {
        "brand": None,
        "impersonation": False
    }


def check_ssl(url):
    try:
        hostname = urlparse(url).netloc

        context = ssl.create_default_context()

        with socket.create_connection((hostname, 443), timeout=5) as sock:
            with context.wrap_socket(sock, server_hostname=hostname):
                return {
                    "ssl_valid": True
                }

    except Exception:
        return {
            "ssl_valid": False
        }


def check_domain_age(url):
    try:
        domain = urlparse(url).netloc.replace("www.", "")

        info = whois.whois(domain)

        creation_date = info.creation_date

        if isinstance(creation_date, list):
            creation_date = creation_date[0]

        age_days = (datetime.now(creation_date.tzinfo) - creation_date).days

        return {
            "domain_age_days": age_days
        }

    except Exception:
        return {
            "domain_age_days": "Unknown"
        }


def check_security_headers(url):
    try:
        headers = {
            "User-Agent": "Mozilla/5.0"
        }

        response = requests.get(url, headers=headers, timeout=10)

        return {
            "security_headers": {
                "content_security_policy": response.headers.get("Content-Security-Policy") is not None,
                "x_frame_options": response.headers.get("X-Frame-Options") is not None
            }
        }

    except Exception:
        return {
            "security_headers": {
                "content_security_policy": False,
                "x_frame_options": False
            }
        }


# =====================================================
# Phase 4 - HTML Scraping
# =====================================================

def scan_html(url):
    try:
        response = requests.get(url, timeout=10)

        soup = BeautifulSoup(response.text, "html.parser")

        return {
            "status": "success",
            "soup": soup,
            "domain": urlparse(url).netloc
        }

    except Exception:
        return None
    # -------------------------
# Login Form Detection
# -------------------------
def detect_login_form(url):
    html = scan_html(url)

    if html is None:
        return {
            "login_form": False
        }

    soup = html["soup"]

    password = soup.find("input", {"type": "password"})

    if password:
        return {
            "login_form": True
        }

    return {
        "login_form": False
    }
# -------------------------
# External Form Action Detection
# -------------------------
def detect_external_form(url):
    html = scan_html(url)

    if html is None:
        return {
            "external_form_action": False
        }

    soup = html["soup"]
    current_domain = html["domain"]

    forms = soup.find_all("form")

    for form in forms:
        action = form.get("action")

        if action and action.startswith("http"):
            action_domain = urlparse(action).netloc

            if action_domain != current_domain:
                return {
                    "external_form_action": True
                }

    return {
        "external_form_action": False
    }
# -------------------------
# Hidden Iframe Detection
# -------------------------
def detect_hidden_iframe(url):
    html = scan_html(url)

    if html is None:
        return {
            "hidden_iframe": False
        }

    soup = html["soup"]

    iframes = soup.find_all("iframe")

    for iframe in iframes:

        style = iframe.get("style", "").lower()

        if (
            "display:none" in style or
            "visibility:hidden" in style or
            iframe.has_attr("hidden")
        ):
            return {
                "hidden_iframe": True
            }

    return {
        "hidden_iframe": False
    }
# -------------------------
# Meta Refresh Detection
# -------------------------
def detect_meta_refresh(url):
    html = scan_html(url)

    if html is None:
        return {
            "meta_refresh": False
        }

    soup = html["soup"]

    meta = soup.find("meta", attrs={"http-equiv": "refresh"})

    if meta:
        return {
            "meta_refresh": True
        }

    return {
        "meta_refresh": False
    }
# -------------------------
# Risk Score Calculation
# -------------------------
SHORTENER_DOMAINS = [
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "cutt.ly",
    "rb.gy",
    "is.gd",
    "ow.ly",
    "buff.ly",
    "shorturl.at",
]
def calculate_risk_score(result):
    score = 0
    url = result.get("original_url", "").lower()
    is_shortener = any(
    shortener in url
    for shortener in SHORTENER_DOMAINS
)
    
    special_domains = [
        "t.me",
        "wa.me",
        "whatsapp.com",
        "facebook.com",
        "instagram.com",
        "linktr.ee",
        "bit.ly",
        "tinyurl.com",
    ]
    
    

    is_special = any(domain in url for domain in special_domains)
    suspicious_keywords = [
        
        
        
        
        
        "register_now",
        "register-now",

        "verification",
        "need_job",
        "job",
        "claim",
        "reward",
        "bonus",
        "free",
        "otp",
        "password",
        "wallet",
        "bank",
        "update",
        "urgent"
    ]

    matched_keywords = [
    keyword
    for keyword in suspicious_keywords
    if keyword in url
]

    keyword_found = len(matched_keywords) > 0

    result["matched_keywords"] = matched_keywords
    # URL Shortener
    if is_shortener:
        score += 15
        # SSL
    if not result.get("ssl_valid", True):
            score += 20

        # Brand Impersonation
    if result.get("brand_check", {}).get("impersonation"):
            score += 25

    
    # Domain Age / Special URL Logic
    age = result.get("domain_age_days")

    if is_special:

    # First priority: suspicious keywords
        if keyword_found:
            score = max(score, 50)

    # Second priority: domain age
        elif isinstance(age, int):
            if age < 180:
                score += 5

    else:
            # Normal websites
            if isinstance(age, int):
                if age < 180:
                    score += 15

    # Security Headers
    headers = result.get("security_headers", {})

    if not headers.get("content_security_policy", False):
        score += 5

    if not headers.get("x_frame_options", False):
        score += 5

    # Login Form
    if result.get("login_form"):
        score += 10

    # External Form
    if result.get("external_form_action"):
        score += 20

    # Hidden Iframe
    if result.get("hidden_iframe"):
        score += 15

    # Meta Refresh
    if result.get("meta_refresh"):
        score += 10

    if score > 100:
        score = 100

    return {
        "risk_score": score
    }
# -------------------------
# Severity Level
# -------------------------
def calculate_severity(score):

    if score <= 30:
        return {
            "severity": "Low"
        }

    elif score <= 70:
        return {
            "severity": "Medium"
        }

    else:
        return {
            "severity": "High"
        }