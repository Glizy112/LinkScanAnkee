import validators
import requests
from urllib.parse import urlparse

def validate_url(url):
    if not url.startswith("http://") and not url.startswith("https://"):
     url = "https://" + url

    try:
        parsed = urlparse(url)
        # Encode non-ascii domain parts to punycode (e.g., xn--)
        puny_host = parsed.netloc.encode('idna').decode('ascii')
        # Reconstruct normalized URL string
        normalized_url = parsed._replace(netloc=puny_host).geturl()
    except Exception:
        return {"status": "error", "message": "Invalid URL string composition"}

    if not validators.url(normalized_url):
        return {
            "status": "error",
            "message": "Invalid URL"
        }

    try:
        response = requests.get(
            url,
            timeout=10,
            allow_redirects=True,
            headers={"User-Agent": "Mozilla/5.0 Scan-Link"}
    )
        canonical_url = response.url
        reachable = True
    except requests.exceptions.SSLError:
        canonical_url = url
        reachable = False
        # return {
        #     "status": "error",
        #     "message": "SSL Certificate Invalid"
        # }
    except requests.exceptions.RequestException:
        canonical_url = url
        reachable = False
        # return {
        #     "status": "error",
        #     "message": "Website not reachable"
        # }

    return {
        "status": "success",
        "original_url": url,
        "canonical_url": canonical_url,
        "final_url": canonical_url,
        "site_reachable": reachable,
    }