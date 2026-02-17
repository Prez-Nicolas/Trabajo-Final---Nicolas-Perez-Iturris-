document.querySelectorAll("section").forEach(section => {
  const carousel = section.querySelector(".carousel");
  const prev = section.querySelector(".prev");
  const next = section.querySelector(".next");

  next.addEventListener("click", () => {
    carousel.scrollBy({ left: 300, behavior: "smooth" });
  });

  prev.addEventListener("click", () => {
    carousel.scrollBy({ left: -300, behavior: "smooth" });
  });
});