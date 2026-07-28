"""
==========================================
CineBook Pro
app.py
Main Flask Application
==========================================
"""

import os
from flask import Flask
from flask_cors import CORS

from routes import api
from database import initialize_database


def create_app():
    """
    Create and configure the Flask application.
    """
    app = Flask(__name__)

    # Enable CORS for ALL origins (Netlify will call this)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Register API routes
    app.register_blueprint(api)

    return app


# Make sure the database exists
initialize_database()

# Create Flask app
app = create_app()


# -----------------------------------------
# RUN SERVER
# -----------------------------------------

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    
    print("=" * 50)
    print("🎬 CineBook Pro Backend")
    print("=" * 50)
    print(f"Server Started on port {port}")
    print("=" * 50)

    app.run(host="0.0.0.0", port=port, debug=False)