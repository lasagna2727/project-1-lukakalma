
document.addEventListener("DOMContentLoaded", function () {
  const carousel = document.querySelector("#testimonialCarousel");

  if (!carousel) return;

  const slides = Array.from(
    carousel.querySelectorAll(".testimonial-slide")
  );

  const prev = carousel.querySelector("#prevSlide");
  const next = carousel.querySelector("#nextSlide");

  if (!slides.length || !prev || !next) return;

  let current = 0;
  let animating = false;

  slides.forEach((slide, index) => {
    slide.style.position = index === 0 ? "relative" : "absolute";
    slide.style.inset = "0";
    slide.style.width = "100%";
    slide.style.transform =
      index === 0 ? "translateY(0)" : "translateY(100%)";
    slide.style.zIndex = index === 0 ? "1" : "0";
  });

  function move(direction) {
    if (animating || slides.length < 2) return;

    animating = true;

    const nextIndex =
      (current + direction + slides.length) % slides.length;

    const currentSlide = slides[current];
    const nextSlide = slides[nextIndex];

    nextSlide.style.transition = "none";
    nextSlide.style.position = "absolute";
    nextSlide.style.transform = `translateY(${direction * 100}%)`;
    nextSlide.style.zIndex = "2";

    currentSlide.style.zIndex = "1";

    nextSlide.offsetHeight;

    nextSlide.style.transition = "transform .6s ease-in-out";
    currentSlide.style.transition = "transform .6s ease-in-out";

    nextSlide.style.transform = "translateY(0)";
    currentSlide.style.transform = `translateY(${-direction * 100}%)`;

    setTimeout(() => {
      currentSlide.style.transition = "none";
      currentSlide.style.position = "absolute";
      currentSlide.style.transform = `translateY(${direction * 100}%)`;
      currentSlide.style.zIndex = "0";

      nextSlide.style.position = "relative";
      nextSlide.style.transform = "translateY(0)";
      nextSlide.style.zIndex = "1";

      current = nextIndex;
      animating = false;
    }, 600);
  }

  prev.addEventListener("click", () => move(1));
  next.addEventListener("click", () => move(-1));
});
