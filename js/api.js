/* ==========================================
   CineBook Pro
   File: api.js
   Description:
   All communication with Flask Backend
========================================== */

// OLD (local development)
// const API_BASE = "http://127.0.0.1:5000";

// NEW (production - use your actual Render URL)
const API_BASE = "https://cinebook-pro.onrender.com";

/* ===========================
   REQUEST HELPER
=========================== */

async function apiRequest(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, options);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Request failed.");
        }
        return data;
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}

/* ===========================
   MOVIES
=========================== */

async function fetchMovies() {
    return await apiRequest("/api/movies");
}

/* ===========================
   SHOWTIMES
=========================== */

async function fetchShowtimes(movieId) {
    return await apiRequest(`/api/showtimes/${movieId}`);
}

/* ===========================
   SEATS
=========================== */

async function fetchSeats(showtimeId) {
    return await apiRequest(`/api/seats/${showtimeId}`);
}

/* ===========================
   DASHBOARD
=========================== */

async function fetchDashboard() {
    return await apiRequest("/api/dashboard");
}

/* ===========================
   BOOKINGS
=========================== */

async function fetchBookings() {
    return await apiRequest("/api/bookings");
}

/* ===========================
   CREATE BOOKING
=========================== */

async function createBooking(bookingData) {
    return await apiRequest("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData)
    });
}

/* ===========================
   RESET
=========================== */

async function resetCinema() {
    return await apiRequest("/api/reset", { method: "POST" });
}