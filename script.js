// IMPORTANT: Replace this with your business WhatsApp number, including country code.
// Example format for India: 919876543210 (no +, spaces or hyphens)
const WHATSAPP_NUMBER = "917499405753";

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please add your WhatsApp number in script.js before using booking enquiries.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello Morya Filmss & Photography! I would like to enquire about a booking.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Event: ${data.get("event")}`,
    `Event date: ${data.get("date") || "Not decided"}`,
    `Location: ${data.get("location") || "Not specified"}`
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

// Portfolio category filters
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.filter;
  galleryItems.forEach(card => card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter));
}));
// Tap a portfolio image to view it larger
const lightbox = document.getElementById("lightbox");
if (lightbox) {
  galleryItems.forEach(card => card.querySelector("img").addEventListener("click", event => {
    lightbox.querySelector("img").src = event.currentTarget.dataset.full;
    lightbox.classList.add("open"); lightbox.setAttribute("aria-hidden", "false");
  }));
  const closeLightbox = () => { lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden", "true"); };
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });
}
