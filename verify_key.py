import urllib.request
import json
import socket

def test_api_key(api_key, model="gemini-1.5-flash"):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    
    headers = {
        'Content-Type': 'application/json'
    }
    
    data = {
        "contents": [{
            "parts": [{"text": "Reply with 'API Key is working!'"}]
        }]
    }
    
    req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers=headers, method='POST')
    
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            result = json.loads(response.read().decode())
            print(f"SUCCESS! {model} model responded:")
            print(result['candidates'][0]['content']['parts'][0]['text'])
            return True
    except urllib.error.HTTPError as e:
        error_msg = e.read().decode('utf-8')
        print(f"HTTP ERROR {e.code}:")
        try:
            print(json.loads(error_msg)['error']['message'])
        except:
            print(error_msg)
        return False
    except Exception as e:
        print(f"NETWORK ERROR: {e}")
        return False

if __name__ == "__main__":
    key = "AIzaSyCCLfNgbXyYjSK4L-X5jJAeVyIVh8y3wug"
    
    print("Testing against gemini-1.5-flash (Standard Production Model)...")
    res1 = test_api_key(key, "gemini-1.5-flash")
    
    print("\n---")
    print("Testing against gemini-3-flash-preview (User Requested Model)...")
    res2 = test_api_key(key, "gemini-3-flash-preview")
    
    print("\n---")
    print("Testing against gemini-2.5-flash (Original Model Designator)...")
    res3 = test_api_key(key, "gemini-2.5-flash")
