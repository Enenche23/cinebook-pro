/* ==========================================
   CineBook Pro
   File: ui.js
   Description:
   User Interface Functions
========================================== */

/* ===========================
   SHORTCUT
=========================== */

function $(id) {
    return document.getElementById(id);
}

/* ===========================
   UPDATE RECEIPT
=========================== */

function updateReceipt(data, totals) {
    $("movieOutput").textContent = getMovieTitle(data.movie);
    $("seatOutput").textContent = data.seat;
    $("ticketOutput").textContent = totals.tickets;

    // Show selected seats
    const seatsLabel = data.selectedSeats && data.selectedSeats.length > 0
        ? data.selectedSeats.join(", ")
        : "-";
    $("seatOutput").textContent = `${data.seat} (${seatsLabel})`;

    $("baseOutput").textContent = formatCurrency(totals.basePrice);
    $("snackOutput").textContent = formatCurrency(totals.snackTotal);
    $("serviceOutput").textContent = formatCurrency(totals.seatCharge);
    $("weekendOutput").textContent = formatCurrency(totals.weekendCharge);
    $("discountOutput").textContent = "-" + formatCurrency(totals.memberDiscount);
    $("promoOutput").textContent = "-" + formatCurrency(totals.promoDiscount);
    $("totalOutput").textContent = formatCurrency(totals.grandTotal);
    $("bookingId").textContent = generateBookingID();
    $("statusOutput").textContent = "Booking Confirmed";
    $("statusOutput").style.color = "#22c55e";
}

/* ===========================
   RESET RECEIPT
=========================== */

function resetReceipt() {
    $("movieOutput").textContent = "-";
    $("seatOutput").textContent = "-";
    $("ticketOutput").textContent = "0";
    $("baseOutput").textContent = "$0.00";
    $("snackOutput").textContent = "$0.00";
    $("serviceOutput").textContent = "$0.00";
    $("weekendOutput").textContent = "$0.00";
    $("discountOutput").textContent = "-$0.00";
    $("promoOutput").textContent = "-$0.00";
    $("totalOutput").textContent = "$0.00";
    $("bookingId").textContent = "CB-000000";
    $("statusOutput").textContent = "Waiting...";
    $("statusOutput").style.color = "#f59e0b";
}

/* ===========================
   SHOW MESSAGE
=========================== */

function showMessage(message, success = true) {
    let banner = $("messageBanner");

    if (!banner) {
        banner = document.createElement("div");
        banner.id = "messageBanner";
        banner.style.position = "fixed";
        banner.style.top = "20px";
        banner.style.right = "20px";
        banner.style.padding = "15px 20px";
        banner.style.borderRadius = "10px";
        banner.style.fontWeight = "600";
        banner.style.color = "#fff";
        banner.style.zIndex = "9999";
        banner.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";
        document.body.appendChild(banner);
    }

    banner.style.background = success ? "#22c55e" : "#ef4444";
    banner.textContent = message;
    banner.style.display = "block";

    setTimeout(() => {
        banner.style.display = "none";
    }, 3000);
}

/* ===========================
   UPDATE STATUS
=========================== */

function setBookingStatus(status) {
    const output = $("statusOutput");
    output.textContent = status;

    switch (status.toLowerCase()) {
        case "booking confirmed":
            output.style.color = "#22c55e";
            break;
        case "pending":
            output.style.color = "#f59e0b";
            break;
        case "cancelled":
            output.style.color = "#ef4444";
            break;
        default:
            output.style.color = "#ffffff";
    }
}

/* ===========================
   DISPLAY MOVIE DETAILS
=========================== */

function displayMovieDetails(code) {
    const movie = getMovie(code);
    if (!movie) return;

    console.log("Movie");
    console.log(movie.title);
    console.log(movie.genre);
    console.log(movie.rating);
    console.log(movie.duration);
}

/* ===========================
   GET SELECTED EXTRAS
=========================== */

function getSelectedExtras() {
    const extras = [];
    document.querySelectorAll(".extra").forEach(item => {
        if (item.checked) {
            extras.push(item.value);
        }
    });
    return extras;
}

/* ===========================
   COLLECT FORM DATA
=========================== */

function collectBookingData() {
    return {
        movie: $("movie").value,
        seat: $("seat").value,
        age: Number($("age").value),
        tickets: Number($("tickets").value),
        showTime: $("showTime").value,
        member: $("member").checked,
        weekend: $("weekend").checked,
        promo: $("promo").value,
        extras: getSelectedExtras(),
        selectedSeats: getSelectedSeats()
    };
}

/* ===========================
   VALIDATE FORM
=========================== */

function validateBooking(data) {
    if (!data.movie) {
        showMessage("Please choose a movie.", false);
        return false;
    }

    if (data.age < 1) {
        showMessage("Please enter a valid age.", false);
        return false;
    }

    if (data.tickets < 1) {
        showMessage("At least one ticket is required.", false);
        return false;
    }

    // Validate seat count matches ticket count
    if (data.selectedSeats.length !== data.tickets) {
        showMessage(
            `Please select exactly ${data.tickets} seat(s). You have ${data.selectedSeats.length} selected.`,
            false
        );
        return false;
    }

    return true;
}

/* ===========================
   END OF FILE
=========================== */