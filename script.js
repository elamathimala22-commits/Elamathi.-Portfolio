// Open and close the mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after clicking a navigation link.
document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Display the current year automatically in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Show the back-to-top button after scrolling down.
const topButton = document.getElementById("topButton");

window.addEventListener("scroll", () => {
  topButton.classList.toggle("show", window.scrollY > 300);
});

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
