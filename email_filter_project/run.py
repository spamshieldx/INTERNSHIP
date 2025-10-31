<<<<<<< HEAD
from flask import Flask, jsonify, request, session, send_from_directory
from flask_cors import CORS
from app.routes import main
import os
app = Flask(__name__, static_folder='../spam-email-detector/dist', static_url_path='')
app.secret_key = "supersecret"

# Allow frontend (5173) access
CORS(app, supports_credentials=True, origins=["http://localhost:5173"])
=======
from flask import Flask
from app.routes import main as main_bp
import os
from app import create_app

# Create app via factory
app = create_app()

# Ensure templates folder is loaded correctly
app = Flask(__name__, template_folder=os.path.join(os.path.dirname(__file__), 'app', 'templates'))
app.secret_key = 'your-secret-key'
app.register_blueprint(main_bp)
>>>>>>> a93fc37f9d1b0aa84b8aee66317da2f50992fdd1

app.register_blueprint(main)

@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Credentials"] = "true"
    response.headers["Access-Control-Allow-Origin"] = "http://localhost:5173"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type,Authorization"
    response.headers["Access-Control-Allow-Methods"] = "GET,POST,OPTIONS"
    return response

@app.route("/api/inbox_view")
def inbox_view():
    if "user" not in session:
        return jsonify({"error": "unauthorized"}), 401
    return jsonify({"emails": [{"subject": "Welcome", "sender": "university@example.com"}]})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
