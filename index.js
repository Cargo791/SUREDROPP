document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     MOBILE MENU
  ========================== */
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  /* =========================
     MAIN CAROUSEL (BIG)
     HTML ID: solutions-carousel-main
     With Prev/Next
  ========================== */
  const mainCarousel = document.getElementById("solutions-carousel-main");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  let mainIndex = 0;
  let mainInterval;

  if (mainCarousel) {
    const total = mainCarousel.children.length;

    const updateMainCarousel = () => {
      mainCarousel.style.transform = `translateX(-${mainIndex * 100}%)`;
      mainCarousel.style.transition = "transform 0.7s ease-in-out";
    };

    const startMainAutoSlide = () => {
      mainInterval = setInterval(() => {
        mainIndex = (mainIndex + 1) % total;
        updateMainCarousel();
      }, 10000);
    };

    const resetMainAutoSlide = () => {
      clearInterval(mainInterval);
      startMainAutoSlide();
    };

    // NEXT button
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        mainIndex = (mainIndex + 1) % total;
        updateMainCarousel();
        resetMainAutoSlide();
      });
    }

    // PREV button
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        mainIndex = (mainIndex - 1 + total) % total;
        updateMainCarousel();
        resetMainAutoSlide();
      });
    }

    startMainAutoSlide();
  }

  /* =========================
     MINI CAROUSEL (2 CARDS)
     HTML ID: solutions-carousel-mini
  ========================== */
  const miniCarousel = document.getElementById("solutions-carousel-mini");
  const miniDots = document.querySelectorAll(".dot");
  let miniIndex = 0;
  let miniInterval;

  if (miniCarousel) {
    const totalMini = miniCarousel.children.length;

    const updateMiniCarousel = () => {
      miniCarousel.style.transform = `translateX(-${miniIndex * 100}%)`;
      miniCarousel.style.transition = "transform 0.7s ease-in-out";

      if (miniDots.length) {
        miniDots.forEach((d, i) => {
          d.classList.toggle("bg-blue-900", i === miniIndex);
          d.classList.toggle("bg-gray-400", i !== miniIndex);
        });
      }
    };

    const startMiniAutoSlide = () => {
      miniInterval = setInterval(() => {
        miniIndex = (miniIndex + 1) % totalMini;
        updateMiniCarousel();
      }, 5000);
    };

    const resetMiniAutoSlide = () => {
      clearInterval(miniInterval);
      startMiniAutoSlide();
    };

    // Optional: click dots
    if (miniDots.length) {
      miniDots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
          miniIndex = i;
          updateMiniCarousel();
          resetMiniAutoSlide();
        });
      });
    }

    startMiniAutoSlide();
  }

  /* =========================
     TESTIMONIAL CAROUSEL
     HTML ID: testimonial-carousel
  ========================== */
  const testimonialCarousel = document.getElementById("testimonial-carousel");
  const testimonialDots = document.querySelectorAll(".testimonial-dot");
  let testimonialIndex = 0;
  let testimonialInterval;

  if (testimonialCarousel) {
    const totalTest = testimonialCarousel.children.length;

    const updateTestimonial = (i) => {
      testimonialIndex = i;
      testimonialCarousel.style.transform = `translateX(-${testimonialIndex * 100}%)`;
      testimonialCarousel.style.transition = "transform 0.7s ease-in-out";

      if (testimonialDots.length) {
        testimonialDots.forEach((dot, idx) => {
          dot.classList.toggle("bg-white/50", idx === testimonialIndex);
          dot.classList.toggle("bg-white/30", idx !== testimonialIndex);
        });
      }
    };

    const startTestimonialAuto = () => {
      testimonialInterval = setInterval(() => {
        updateTestimonial((testimonialIndex + 1) % totalTest);
      }, 5000);
    };

    if (testimonialDots.length) {
      testimonialDots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
          updateTestimonial(i);
          clearInterval(testimonialInterval);
          startTestimonialAuto();
        });
      });
    }

    startTestimonialAuto();
  }

  /* =========================
     COUNTER ANIMATION
  ========================== */
  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || "";
    let count = 0;

    const update = () => {
      const increment = Math.ceil(target / 80);
      count += increment;

      if (count < target) {
        counter.innerText = count + suffix;
        requestAnimationFrame(update);
      } else {
        counter.innerText = target + suffix;
      }
    };

    update();
  });

  /* =========================
     SHIPPING TYPE SELECT
  ========================== */
  const shipButtons = document.querySelectorAll(".ship-btn");
  const typeInput = document.getElementById("type");
  const result = document.getElementById("result");

  shipButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      shipButtons.forEach(b => b.classList.remove("bg-[#0A1F44]", "text-white"));
      btn.classList.add("bg-[#0A1F44]", "text-white");
      typeInput.value = btn.dataset.type;
    });
  });

  /* =========================
     QUOTE CALCULATOR (USD)
  ========================== */
  const quoteForm = document.getElementById("quoteForm");

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const weight = Number(document.getElementById("weight").value);
      const type = typeInput.value;

      if (!weight || weight <= 0) {
        result.innerText = "Please enter a valid weight";
        return;
      }

      if (!type) {
        result.innerText = "Please select a shipment type";
        return;
      }

      let price = 0;

      if (type === "land") price = weight * 70;
      if (type === "sea") price = weight * 100;
      if (type === "air") price = weight * 500;

      result.innerText = `$${price.toLocaleString()}`;
    });
  }

});
const scrollWrapper = document.getElementById("scrollToTopWrapper");
const scrollBtn = document.getElementById("scrollToTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    scrollWrapper.classList.remove("opacity-0", "pointer-events-none");
    scrollWrapper.classList.add("opacity-100", "pointer-events-auto");
  } else {
    scrollWrapper.classList.remove("opacity-100", "pointer-events-auto");
    scrollWrapper.classList.add("opacity-0", "pointer-events-none");
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
