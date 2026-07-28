"""
==========================================
CineBook Pro
app.py

Main Flask Application
==========================================
"""

from flask import Flask
from flask_cors import CORS

from routes import api
from database import initialize_database


def create_app():
    """
    Create and configure the Flask application.
    """

    app = Flask(__name__)

    # Enable CORS
    CORS(app)

    # Register API routes
    app.register_blueprint(api)

    return app


# -----------------------------------------
# START APPLICATION
# -----------------------------------------

# Make sure the database exists
initialize_database()

# Create Flask app
app = create_app()


# -----------------------------------------
# RUN SERVER
# -----------------------------------------

if __name__ == "__main__":

    print("=" * 50)
    print("🎬 CineBook Pro Backend")
    print("=" * 50)
    print("Server Started")
    print("http://127.0.0.1:5000")
    print("=" * 50)

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )