from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
import requests
import os

# Load environment variables
load_dotenv()

# Get API Key
API_KEY = os.getenv("OPENROUTER_API_KEY")

# Check if API key exists
if not API_KEY:
    raise ValueError("OPENROUTER_API_KEY not found in .env file")

# Create Flask app
app = Flask(__name__)


# ---------------- HOME PAGE ---------------- #

@app.route("/")
def home():
    return render_template("index.html")


# ---------------- CHAT API ---------------- #

@app.route("/chat", methods=["POST"])
def chat():
    try:
        # Get user message
        data = request.get_json()

        user_message = data.get("message", "")

        if not user_message:
            return jsonify({
                "reply": "Please enter a message."
            })

        # Send request to OpenRouter
        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {API_KEY}",
                "Content-Type": "application/json"
            },
            json={
                "model": "tencent/hy3:free",
                "messages": [
                    {
                        "role": "user",
                        "content": user_message
                    }
                ]
            }
        )

        # Print response in terminal
        print("Status Code:", response.status_code)
        print("Response:", response.text)

        # Convert to JSON
        result = response.json()

        # If API returned an error
        if response.status_code != 200:

            error_message = result.get("error", {}).get(
                "message",
                "Unknown API Error"
            )

            return jsonify({
                "reply": f"OpenRouter Error: {error_message}"
            })

        # Successful response
        ai_reply = result["choices"][0]["message"]["content"]

        return jsonify({
            "reply": ai_reply
        })

    except Exception as e:

        print("ERROR:", str(e))

        return jsonify({
            "reply": f"Server Error: {str(e)}"
        })


# ---------------- RUN APP ---------------- #

if __name__ == "__main__":
    app.run(debug=True)