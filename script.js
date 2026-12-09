// Shared interactions: mobile navigation, scroll reveals, and the final letter.
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      });
    });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  const letterButton = document.getElementById("open-letter");
  const letter = document.getElementById("final-letter");
  if (letterButton && letter) {
    letterButton.addEventListener("click", () => {
      const opening = letter.hidden;
      letter.hidden = !opening;
      letterButton.setAttribute("aria-expanded", String(opening));
      letterButton.querySelector(".envelope-label").textContent =
        opening ? "Your letter is open ♡" : "A little letter for you";
      if (opening) {
        setTimeout(() => letter.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
      }
    });
  }
});
