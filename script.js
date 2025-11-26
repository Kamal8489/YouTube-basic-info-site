// Mobile Navbar Toggle
function toggleMenu() {
  const nav = document.getElementById("mobileNav");
  nav.style.display = nav.style.display === "block" ? "none" : "block";
}

// Scroll Reveal Animation
const sections = document.querySelectorAll("h2");

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight - 100;

  sections.forEach((sec) => {
    const top = sec.getBoundingClientRect().top;

    if (top < trigger) {
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0px)";
    }
  });
});
