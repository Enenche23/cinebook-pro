/* ==========================================
   CineBook Pro
   File: utils.js
   Description:
   Utility Functions
========================================== */

/* ===========================
   FORMAT CURRENCY
=========================== */

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(amount);
}

/* ===========================
   TODAY'S DATE
=========================== */

function getCurrentDate() {
    return new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

/* ===========================
   CURRENT TIME
=========================== */

function getCurrentTime() {
    return new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

/* ===========================
   DATE & TIME
=========================== */

function getDateTime() {
    return `${getCurrentDate()} ${getCurrentTime()}`;
}

/* ===========================
   RANDOM NUMBER
=========================== */

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/* ===========================
   BOOKING ID
=========================== */

function generateBookingID() {
    const id = randomNumber(100000, 999999);
    return `CB-${id}`;
}

/* ===========================
   VALID NUMBER
=========================== */

function isPositiveNumber(value) {
    return !isNaN(value) && Number(value) > 0;
}

/* ===========================
   TAX
=========================== */

function calculateTax(amount) {
    const TAX_RATE = 0.075;
    return amount * TAX_RATE;
}

/* ===========================
   ROUND TO 2 DECIMALS
=========================== */

function roundMoney(amount) {
    return Math.round(amount * 100) / 100;
}

/* ===========================
   GET TICKET LIMIT
=========================== */

function getTicketLimit() {
    const ticketsInput = document.getElementById("tickets");
    return ticketsInput ? Number(ticketsInput.value) || 1 : 1;
}

/* ===========================
   GET SELECTED SEATS
=========================== */

function getSelectedSeats() {
    const selected = document.querySelectorAll(".seat.selected");
    return Array.from(selected).map(seat => seat.dataset.seat);
}

/* ===========================
   CREATE CINEMA SEATS
=========================== */

function generateSeatGrid() {
    const grid = document.getElementById("seatGrid");
    if (!grid) return;

    grid.innerHTML = "";

    const rows = ["A", "B", "C", "D"];

    rows.forEach(row => {
        for (let seat = 1; seat <= 5; seat++) {
            const button = document.createElement("button");
            button.className = "seat available";
            button.textContent = `${row}${seat}`;
            button.dataset.seat = `${row}${seat}`;

            // Randomly reserve ~15% of seats
            if (Math.random() < 0.15) {
                button.classList.remove("available");
                button.classList.add("reserved");
            }

            grid.appendChild(button);
        }
    });
}

/* ===========================
   ENABLE MULTI-SEAT SELECTION
=========================== */

function enableSeatSelection() {
    const seats = document.querySelectorAll(".seat.available");

    seats.forEach(seat => {
        seat.addEventListener("click", () => {
            const limit = getTicketLimit();

            // If already selected, deselect it
            if (seat.classList.contains("selected")) {
                seat.classList.remove("selected");
                updateSeatCounter();
                return;
            }

            // If at limit, show warning and block
            const currentlySelected = document.querySelectorAll(".seat.selected").length;
            if (currentlySelected >= limit) {
                showMessage(`You can only select ${limit} seat(s) for ${limit} ticket(s).`, false);
                return;
            }

            // Select the seat
            seat.classList.add("selected");
            updateSeatCounter();
        });
    });
}

/* ===========================
   UPDATE SEAT COUNTER UI
=========================== */

function updateSeatCounter() {
    const selected = getSelectedSeats();
    const limit = getTicketLimit();

    // Update the seat section heading to show count
    const heading = document.querySelector("#seatGrid")?.previousElementSibling;
    if (heading && heading.tagName === "H2") {
        heading.textContent = `🪑 Select Your Seat (${selected.length}/${limit})`;
    }
}

/* ===========================
   ENFORCE SEAT LIMIT ON TICKET CHANGE
=========================== */

function enforceSeatLimit() {
    const limit = getTicketLimit();
    const selected = document.querySelectorAll(".seat.selected");

    // If tickets reduced below selected seats, deselect extras
    if (selected.length > limit) {
        const toDeselect = Array.from(selected).slice(limit);
        toDeselect.forEach(seat => seat.classList.remove("selected"));
        showMessage(`Adjusted selection to ${limit} seat(s).`, true);
    }

    updateSeatCounter();
}

/* ===========================
   RESET FORM
=========================== */

function resetBookingForm() {
    document.getElementById("movie").selectedIndex = 0;
    document.getElementById("seat").selectedIndex = 0;
    document.getElementById("age").value = 21;
    document.getElementById("tickets").value = 1;
    document.getElementById("showTime").selectedIndex = 2;
    document.getElementById("promo").value = "";
    document.getElementById("member").checked = false;
    document.getElementById("weekend").checked = false;

    document.querySelectorAll(".extra").forEach(item => item.checked = false);
    document.querySelectorAll(".seat.selected").forEach(seat => seat.classList.remove("selected"));

    updateSeatCounter();
}

/* ===========================
   SCROLL TO BOOKING
=========================== */

function scrollToBooking() {
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

/* ===========================
   PRINT RECEIPT
=========================== */

function printReceipt() {
    window.print();
}

/* ===========================
   END OF FILE
=========================== */