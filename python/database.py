import sqlite3
import os
import random

DB_PATH = os.path.join(os.path.dirname(__file__), "cinebook.db")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def initialize_database():
    if not os.path.exists(DB_PATH):
        init_database()


def init_database():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS movies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            code TEXT UNIQUE NOT NULL,
            title TEXT NOT NULL,
            genre TEXT,
            rating REAL,
            duration TEXT,
            year INTEGER,
            price REAL,
            poster TEXT,
            description TEXT
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS showtimes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            movie_id INTEGER NOT NULL,
            time TEXT NOT NULL,
            hall TEXT,
            FOREIGN KEY (movie_id) REFERENCES movies(id)
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS seats (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            showtime_id INTEGER NOT NULL,
            seat_number TEXT NOT NULL,
            status TEXT DEFAULT 'available',
            FOREIGN KEY (showtime_id) REFERENCES showtimes(id)
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_id TEXT UNIQUE NOT NULL,
            movie TEXT NOT NULL,
            seat_type TEXT,
            seat_numbers TEXT,
            age INTEGER,
            tickets INTEGER,
            show_time TEXT,
            member BOOLEAN,
            weekend BOOLEAN,
            promo TEXT,
            extras TEXT,
            total REAL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Seed movies
    sample_movies = [
        ("superman", "Superman", "Action / Adventure", 8.9, "2h 15m", 2025, 15,
         "assets/posters/superman.jpg", "The Man of Steel returns."),
        ("avengers", "Avengers", "Action / Sci-Fi", 9.2, "2h 32m", 2019, 18,
         "assets/posters/avengers.jpg", "Earth's mightiest heroes unite."),
        ("jurassic", "Jurassic World", "Adventure", 8.6, "2h 05m", 2022, 16,
         "assets/posters/jurassic-world.jpg", "Dinosaurs roam the Earth."),
        ("spiderman", "Spider-Man", "Action", 8.8, "2h 10m", 2021, 17,
         "assets/posters/spider-man.jpg", "Peter Parker's biggest challenge."),
        ("insideout", "Inside Out 2", "Animation", 8.5, "1h 48m", 2024, 14,
         "assets/posters/inside-out-2.jpg", "A heartwarming adventure."),
        ("mission", "Mission: Impossible", "Action / Thriller", 9.0, "2h 28m", 2025, 19,
         "assets/posters/mission-impossible.jpg", "Ethan Hunt returns.")
    ]

    cursor.executemany("""
        INSERT OR IGNORE INTO movies (code, title, genre, rating, duration, year, price, poster, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, sample_movies)

    # Seed showtimes & seats
    cursor.execute("SELECT id FROM movies")
    movie_ids = [row["id"] for row in cursor.fetchall()]
    times = ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM", "11:00 PM"]

    for movie_id in movie_ids:
        for i, time in enumerate(times):
            cursor.execute(
                "INSERT INTO showtimes (movie_id, time, hall) VALUES (?, ?, ?)",
                (movie_id, time, f"Hall {i + 1}")
            )

    cursor.execute("SELECT id FROM showtimes")
    showtime_ids = [row["id"] for row in cursor.fetchall()]
    rows = ["A", "B", "C", "D"]

    for showtime_id in showtime_ids:
        for row in rows:
            for num in range(1, 6):
                status = "reserved" if random.random() < 0.15 else "available"
                cursor.execute(
                    "INSERT INTO seats (showtime_id, seat_number, status) VALUES (?, ?, ?)",
                    (showtime_id, f"{row}{num}", status)
                )

    conn.commit()
    conn.close()
    print("✅ Database initialized.")