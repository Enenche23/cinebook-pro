/* ==========================================
   CineBook Pro
   File: pricing.js
   Description:
   Pricing Engine
========================================== */

/* ===========================
   CONSTANTS
=========================== */

const MEMBER_DISCOUNT = 3;

const WEEKEND_SURCHARGE = 2;

const TAX_RATE = 0.075;

/* ===========================
   SHOW TIME MULTIPLIERS
=========================== */

const SHOW_TIME_MULTIPLIER = {

    Morning: 0.90,

    Afternoon: 1.00,

    Evening: 1.10,

    "Late Night": 1.20

};

/* ===========================
   SEAT SURCHARGES
=========================== */

const SEAT_PRICES = {

    Standard: 0,

    Gold: 3,

    Premium: 5,

    VIP: 8

};

/* ===========================
   PROMO CODES
=========================== */

const PROMO_CODES = {

    SUMMER10: {

        type: "percent",

        value: 10

    },

    WELCOME20: {

        type: "fixed",

        value: 20

    },

    MOVIENIGHT: {

        type: "fixed",

        value: 5

    }

};

/* ===========================
   SNACK TOTAL
=========================== */

function calculateSnackTotal() {

    let total = 0;

    document
        .querySelectorAll(".extra")
        .forEach(item => {

            if (item.checked) {

                total += Number(item.value);

            }

        });

    return total;

}

/* ===========================
   PROMO DISCOUNT
=========================== */

function calculatePromoDiscount(

    subtotal,

    promoCode

) {

    if (!promoCode) {

        return 0;

    }

    const promo =

        PROMO_CODES[
            promoCode
                .trim()
                .toUpperCase()
        ];

    if (!promo) {

        return 0;

    }

    if (promo.type === "percent") {

        return subtotal *

            (promo.value / 100);

    }

    return Math.min(

        promo.value,

        subtotal

    );

}

/* ===========================
   MAIN CALCULATOR
=========================== */

function calculateBooking(data) {

    const moviePrice =

        getMoviePrice(data.movie);

    const tickets =

        Number(data.tickets);

    const basePrice =

        moviePrice *

        tickets;

    const showTimeMultiplier =

        SHOW_TIME_MULTIPLIER[
            data.showTime
        ] || 1;

    const showTimeCharge =

        basePrice *

        (showTimeMultiplier - 1);

    const seatCharge =

        (SEAT_PRICES[data.seat] || 0)

        * tickets;

    const snackTotal =

        calculateSnackTotal();

    const weekendCharge =

        data.weekend

            ? WEEKEND_SURCHARGE * tickets

            : 0;

    const memberDiscount =

        data.member && data.age >= 21

            ? MEMBER_DISCOUNT

            : 0;

    const subtotal =

        basePrice +

        showTimeCharge +

        seatCharge +

        snackTotal +

        weekendCharge -

        memberDiscount;

    const promoDiscount =

        calculatePromoDiscount(

            subtotal,

            data.promo

        );

    const taxableAmount =

        subtotal -

        promoDiscount;

    const tax =

        taxableAmount *

        TAX_RATE;

    const grandTotal =

        taxableAmount +

        tax;

    return {

        moviePrice,

        tickets,

        basePrice,

        showTimeCharge,

        seatCharge,

        snackTotal,

        weekendCharge,

        memberDiscount,

        promoDiscount,

        subtotal,

        tax,

        grandTotal:

            roundMoney(

                grandTotal

            )

    };

}

/* ===========================
   END OF FILE
=========================== */