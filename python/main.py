"""
==========================================
CineBook Pro
Python Version
Movie Ticket Booking Calculator
==========================================
"""

BASE_PRICE = 15

SEAT_CHARGES = {
    "Standard": 0,
    "Gold": 3,
    "Premium": 5,
    "VIP": 8
}

SHOW_TIME_CHARGES = {
    "Morning": 0,
    "Afternoon": 0,
    "Evening": 2,
    "Late Night": 4
}


def calculate_booking(
    movie,
    age,
    seat_type,
    show_time,
    tickets,
    is_member,
    is_weekend,
    snacks,
    promo_code=""
):
    """Calculate the total booking price."""

    # Base price
    base_price = BASE_PRICE * tickets

    # Seat charges
    service_charge = SEAT_CHARGES.get(seat_type, 0) * tickets

    # Show time charges
    show_charge = SHOW_TIME_CHARGES.get(show_time, 0) * tickets

    # Weekend surcharge
    weekend_charge = 2 * tickets if is_weekend else 0

    # Membership discount
    member_discount = 3 if is_member and age >= 21 else 0

    # Snacks
    snacks_total = sum(snacks)

    subtotal = (
        base_price
        + service_charge
        + show_charge
        + weekend_charge
        + snacks_total
        - member_discount
    )

    promo_discount = 0

    if promo_code.upper() == "SUMMER10":
        promo_discount = subtotal * 0.10

    elif promo_code.upper() == "WELCOME20":
        promo_discount = 20

    elif promo_code.upper() == "MOVIENIGHT":
        promo_discount = 5

    subtotal -= promo_discount

    tax = subtotal * 0.075

    grand_total = subtotal + tax

    return {
        "movie": movie,
        "tickets": tickets,
        "seat_type": seat_type,
        "base_price": round(base_price, 2),
        "service_charge": round(service_charge, 2),
        "show_time_charge": round(show_charge, 2),
        "weekend_charge": round(weekend_charge, 2),
        "snacks_total": round(snacks_total, 2),
        "member_discount": round(member_discount, 2),
        "promo_discount": round(promo_discount, 2),
        "tax": round(tax, 2),
        "grand_total": round(grand_total, 2)
    }


def print_receipt(receipt):
    """Display a booking receipt."""

    print("\n" + "=" * 40)
    print("        CINEBOOK PRO RECEIPT")
    print("=" * 40)

    print(f"Movie:              {receipt['movie']}")
    print(f"Tickets:            {receipt['tickets']}")
    print(f"Seat Type:          {receipt['seat_type']}")

    print("-" * 40)

    print(f"Base Price:         ${receipt['base_price']:.2f}")
    print(f"Service Charge:     ${receipt['service_charge']:.2f}")
    print(f"Show Time Charge:   ${receipt['show_time_charge']:.2f}")
    print(f"Weekend Charge:     ${receipt['weekend_charge']:.2f}")
    print(f"Snacks:             ${receipt['snacks_total']:.2f}")

    print(f"Member Discount:   -${receipt['member_discount']:.2f}")
    print(f"Promo Discount:    -${receipt['promo_discount']:.2f}")

    print(f"Tax:                ${receipt['tax']:.2f}")

    print("-" * 40)

    print(f"TOTAL:              ${receipt['grand_total']:.2f}")

    print("=" * 40)


if __name__ == "__main__":

    booking = calculate_booking(
        movie="Superman",
        age=25,
        seat_type="VIP",
        show_time="Evening",
        tickets=2,
        is_member=True,
        is_weekend=False,
        snacks=[8, 5],
        promo_code="SUMMER10"
    )

    print_receipt(booking)