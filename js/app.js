/* ==========================================
   CineBook Pro
   File: app.js
   Description:
   Main Application Controller
========================================== */

/* ===========================
   INITIALIZE
=========================== */

document.addEventListener("DOMContentLoaded", initApp);

function initApp() {
    console.log("🎬 CineBook Pro initializing...");

    // 1. Populate movie dropdown
    populateMovieDropdown();

    // 2. Generate seat grid & enable clicks
    generateSeatGrid();
    enableSeatSelection();
    updateSeatCounter();

    // 3. Wire up buttons
    setupEventListeners();

    // 4. Ping backend
    connectBackend();

    console.log("✅ CineBook Pro ready!");
}

/* ===========================
   EVENT LISTENERS
=========================== */

function setupEventListeners() {
    $("calculateBtn").addEventListener("click", handleCalculate);
    $("resetBtn").addEventListener("click", handleReset);
    $("scrollBooking").addEventListener("click", scrollToBooking);

    // Watch ticket count to enforce seat limit
    $("tickets").addEventListener("change", () => {
        enforceSeatLimit();
    });

    $("tickets").addEventListener("input", () => {
        enforceSeatLimit();
    });
}

/* ===========================
   CALCULATE BUTTON
=========================== */

function handleCalculate() {
    const data = collectBookingData();

    if (!validateBooking(data)) {
        return;
    }

    const totals = calculateBooking(data);
    updateReceipt(data, totals);

    // Fire-and-forget save to backend
    syncBooking(data, totals);
}

/* ===========================
   RESET BUTTON
=========================== */

function handleReset() {
    resetBookingForm();
    resetReceipt();

    // Regenerate fresh seat grid
    generateSeatGrid();
    enableSeatSelection();
    updateSeatCounter();
}

/* ===========================
   BACKEND PING
=========================== */

async function connectBackend() {
    try {
        const movies = await fetchMovies();
        console.log("✅ Backend connected. Movies:", movies.length);
        showMessage("Connected to CineBook Pro backend!", true);
    } catch (err) {
        console.log("⚠️ Backend offline. Running in local mode.");
        console.log("   Start it with: python python/app.py");
    }
}

/* ===========================
   SAVE TO BACKEND
=========================== */

async function syncBooking(data, totals) {
    try {
        const payload = {
            movie: data.movie,
            seat_type: data.seat,
            seat_numbers: data.selectedSeats.join(", "),
            age: data.age,
            tickets: data.tickets,
            show_time: data.showTime,
            member: data.member,
            weekend: data.weekend,
            promo: data.promo,
            extras: data.extras,
            total: totals.grandTotal
        };

        const result = await createBooking(payload);
        console.log("💾 Booking saved:", result);
    } catch (err) {
        console.log("💾 Booking saved locally only");
    }
}