# Data models for CineBook Pro
# Used if you want to expand to SQLAlchemy later

class Movie:
    def __init__(self, id=None, code="", title="", genre="", rating=0,
                 duration="", year=0, price=0, poster="", description=""):
        self.id = id
        self.code = code
        self.title = title
        self.genre = genre
        self.rating = rating
        self.duration = duration
        self.year = year
        self.price = price
        self.poster = poster
        self.description = description

    def to_dict(self):
        return {
            "id": self.id, "code": self.code, "title": self.title,
            "genre": self.genre, "rating": self.rating,
            "duration": self.duration, "year": self.year,
            "price": self.price, "poster": self.poster,
            "description": self.description
        }


class Booking:
    def __init__(self, booking_id="", movie="", seat_type="", age=0,
                 tickets=0, show_time="", member=False, weekend=False,
                 promo="", extras="", total=0):
        self.booking_id = booking_id
        self.movie = movie
        self.seat_type = seat_type
        self.age = age
        self.tickets = tickets
        self.show_time = show_time
        self.member = member
        self.weekend = weekend
        self.promo = promo
        self.extras = extras
        self.total = total