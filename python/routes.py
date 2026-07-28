import random
import string
from flask import Blueprint, request, jsonify
from database import get_db

# ======================================
# CREATE BLUEPRINT (must come FIRST)
# ======================================

api = Blueprint("api", __name__, url_prefix="/api")


# ======================================
# HELPERS
# ======================================

def generate_booking_id():
    return "CB-" + "".join(random.choices(string.digits, k=6))


# ======================================
# MOVIES
# ======================================

@api.route("/movies", methods=["GET"])
def get_movies():
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM movies")
    movies = [dict(row) for row in cursor.fetchall()]
    db.close()
    return jsonify(movies)


# ======================================
# SHOWTIMES
# ======================================

@api.route("/showtimes/<int:movie_id>", methods=["GET"])
def get_showtimes(movie_id):
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM showtimes WHERE movie_id = ?", (movie_id,))
    showtimes = [dict(row) for row in cursor.fetchall()]
    db.close()
    return jsonify(showtimes)


# ======================================
# SEATS
# ======================================

@api.route("/seats/<int:showtime_id>", methods=["GET"])
def get_seats(showtime_id):
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM seats WHERE showtime_id = ?", (showtime_id,))
    seats = [dict(row) for row in cursor.fetchall()]
    db.close()
    return jsonify(seats)


# ======================================
# CREATE BOOKING
# ======================================

@api.route("/book", methods=["POST"])
def create_booking():
    data = request.get_json()
    db = get_db()
    cursor = db.cursor()

    booking_id = generate_booking_id()

    cursor.execute("""
        INSERT INTO bookings (booking_id, movie, seat_type, seat_numbers, age, tickets, show_time, member, weekend, promo, extras, total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        booking_id,
        data.get("movie"),
        data.get("seat_type"),
        data.get("seat_numbers", ""),
        data.get("age"),
        data.get("tickets"),
        data.get("show_time"),
        data.get("member", False),
        data.get("weekend", False),
        data.get("promo", ""),
        ",".join(data.get("extras", [])),
        data.get("total", 0)
    ))

    db.commit()
    db.close()

    return jsonify({
        "success": True,
        "booking_id": booking_id,
        "message": "Booking confirmed!",
        "seats": data.get("seat_numbers", "")
    })


# ======================================
# BOOKINGS HISTORY
# ======================================

@api.route("/bookings", methods=["GET"])
def get_bookings():
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM bookings ORDER BY created_at DESC")
    bookings = [dict(row) for row in cursor.fetchall()]
    db.close()
    return jsonify(bookings)


# ======================================
# DASHBOARD
# ======================================

@api.route("/dashboard", methods=["GET"])
def get_dashboard():
    db = get_db()
    cursor = db.cursor()

    cursor.execute("SELECT COUNT(*) as total FROM bookings")
    total_bookings = cursor.fetchone()["total"]

    cursor.execute("SELECT SUM(total) as revenue FROM bookings")
    revenue = cursor.fetchone()["revenue"] or 0

    cursor.execute("SELECT COUNT(*) as movies FROM movies")
    total_movies = cursor.fetchone()["movies"]

    db.close()

    return jsonify({
        "total_bookings": total_bookings,
        "total_revenue": round(revenue, 2),
        "total_movies": total_movies
    })


# ======================================
# RESET
# ======================================

@api.route("/reset", methods=["POST"])
def reset_database():
    db = get_db()
    cursor = db.cursor()
    cursor.execute("DELETE FROM bookings")
    db.commit()
    db.close()
    return jsonify({"success": True, "message": "Database reset"})