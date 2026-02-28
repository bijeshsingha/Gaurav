import urllib.request
import json

url = "https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyCCLfNgbXyYjSK4L-X5jJAeVyIVh8y3wug"
try:
    response = urllib.request.urlopen(url)
    data = json.loads(response.read().decode())
    models = [m['name'] for m in data.get('models', [])]
    with open("models_out.txt", "w", encoding="utf-8") as f:
        for m in models:
            f.write(m + "\n")
except Exception as e:
    print(f"Error: {e}")
