/* ==========================================
   CineBook Pro
   File: storage.js
   Description:
   LocalStorage Helpers
========================================== */

const STORAGE_KEY = "cinebook_bookings";

function saveToLocal(booking) {
    const bookings = getFromLocal();
    bookings.push(booking);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

function getFromLocal() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function clearLocal() {
    localStorage.removeItem(STORAGE_KEY);
}