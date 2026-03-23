// =============================================
// ===== ВЕСЬ КОД ВНУТРИ ОДНОГО DOMContentLoaded =====
// =============================================
document.addEventListener("DOMContentLoaded", () => {
  // =============================================
  // ===== ПЕРЕМЕННЫЕ (теперь безопасно внутри DOMContentLoaded) =====
  // =============================================
  const track = document.querySelector(".slider-track");
  const prevBtn = document.querySelector(".slider-prev");
  const nextBtn = document.querySelector(".slider-next");
  const careerBlock = document.querySelector(".career");
  const popup = document.querySelector(".career-popup");
  const closePopup = document.querySelector(".career-popup__close");
  const modal = document.querySelector(".doc-modal");
  const frame = document.querySelector(".doc-frame");
  const docClose = document.querySelector(".doc-close");
  const diplomaCards = document.querySelectorAll(".diploma-card");
  const diplomaModal = document.querySelector(".diploma-modal");
  const diplomaModalImg = document.querySelector(".diploma-modal-img");
  const diplomaClose = document.querySelector(".diploma-close");
  const mapTrack = document.querySelector(".map-slider-track");
  const mapItems = document.querySelectorAll(".map-slider-track span");
  const mapPrev = document.querySelector(".map-prev");
  const mapNext = document.querySelector(".map-next");
  const mapCards = document.querySelector(".map-cards");
  const appModal = document.querySelector(".app-modal");
  const openBtn = document.querySelector(".application-training");
  const closeBtn = document.querySelector(".app-close");
  const stepBtn = document.querySelector(".step-btn");

  // =============================================
  // ===== АНИМАЦИИ ПОЯВЛЕНИЯ =====
  // =============================================
  const animTargets = [
    { selector: ".map-title", anim: "up", delay: 0 },
    { selector: ".map-subtitle p", anim: "up", delay: 100 },
    { selector: ".map-card", anim: "scale", delay: 0 },
    { selector: ".education-title", anim: "up", delay: 0 },
    { selector: ".education-accent", anim: "up", delay: 100 },
    { selector: ".edu-card", anim: "scale", delay: 0 },
    { selector: ".career__title", anim: "up", delay: 0 },
    { selector: ".career-card", anim: "up", delay: 0 },
    { selector: ".about-title", anim: "up", delay: 0 },
    { selector: ".about-card", anim: "scale", delay: 0 },
    { selector: ".diploma-title", anim: "up", delay: 0 },
    { selector: ".diploma-card", anim: "scale", delay: 0 },
    { selector: ".advantages-title", anim: "up", delay: 0 },
    { selector: ".adv-card", anim: "scale", delay: 0 },
    { selector: ".steps-title", anim: "up", delay: 0 },
    { selector: ".step-card", anim: "up", delay: 0 },
    { selector: ".faq__header-title", anim: "up", delay: 0 },
    { selector: ".faq-card", anim: "scale", delay: 0 },
    { selector: ".contacts-modern__title", anim: "left", delay: 0 },
    { selector: ".form-card", anim: "up", delay: 200 },
    { selector: ".license-card", anim: "scale", delay: 0 },
  ];

  animTargets.forEach(({ selector, anim, delay }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.setAttribute("data-anim", anim);
      const d = delay + i * 80;
      if (d > 0) el.setAttribute("data-delay", String(Math.min(d, 600)));
    });
  });

  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("anim-visible");
          animObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );

  document
    .querySelectorAll("[data-anim]")
    .forEach((el) => animObserver.observe(el));

  // =============================================
  // ===== СЛАЙДЕР ОБРАЗОВАНИЯ =====
  // ИСПРАВЛЕНИЕ: убран scrollIntoView, заменён на ручной scrollLeft
  // scrollIntoView ненадёжен внутри flex — скроллит всю страницу
  // =============================================
  function updateSlider() {
    if (!track) return;

    const cards = track.querySelectorAll(".edu-card");
    if (!cards.length) return;

    cards.forEach((card) => card.classList.remove("active"));

    // 💥 ЦЕНТРАЛЬНАЯ карточка
    const centerIndex = Math.floor(cards.length / 2);
    const activeCard = cards[centerIndex];

    if (activeCard) {
      activeCard.classList.add("active");

      // центрируем красиво
      activeCard.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      track.appendChild(track.firstElementChild); // первый элемент → в конец
      updateSlider();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      track.prepend(track.lastElementChild); // последний элемент → в начало
      updateSlider();
    });
  }

  updateSlider();

  // =============================================
  // ===== POPUP КАРЬЕРА =====
  // =============================================
  if (popup && careerBlock && closePopup) {
    if (!sessionStorage.getItem("careerPopupShown")) {
      const careerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              popup.classList.add("active");
              sessionStorage.setItem("careerPopupShown", "true");
              careerObserver.disconnect();
            }
          });
        },
        {
          threshold: 0.05, // было 0.2 — теперь срабатывает едва секция появилась
          rootMargin: "0px 0px 0px 0px", // было -150px — убрали отступ совсем
        },
      );

      careerObserver.observe(careerBlock);
    }

    closePopup.addEventListener("click", () => {
      popup.classList.remove("active");
    });
  }

  // =============================================
  // ===== ЛИЦЕНЗИИ (PDF модалка) =====
  // =============================================
  if (modal && frame) {
    document.querySelectorAll(".license-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        frame.src = btn.dataset.doc;
        modal.classList.add("active");
      });
    });

    if (docClose) {
      docClose.addEventListener("click", () => {
        modal.classList.remove("active");
        frame.src = "";
      });
    }

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
        frame.src = "";
      }
    });
  }

  // =============================================
  // ===== ДИПЛОМЫ =====
  // =============================================
  if (diplomaModal && diplomaModalImg) {
    diplomaCards.forEach((card) => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        if (!img) return;
        diplomaModalImg.src = img.src;
        diplomaModal.classList.add("active");
      });
    });

    if (diplomaClose) {
      diplomaClose.addEventListener("click", () =>
        diplomaModal.classList.remove("active"),
      );
    }

    diplomaModal.addEventListener("click", (e) => {
      if (e.target === diplomaModal) diplomaModal.classList.remove("active");
    });
  }

  // =============================================
  // ===== FAQ =====
  // =============================================
  const faqCards = document.querySelectorAll(".faq-card");
  faqCards.forEach((card) => {
    card.addEventListener("click", () => {
      faqCards.forEach((other) => {
        if (other !== card) other.classList.remove("active");
      });
      card.classList.toggle("active");
    });
  });

  // =============================================
  // ===== MAP СЛАЙДЕР (текстовые слайды) =====
  // =============================================
  let mapIndex = 0;

  function updateMapSlider() {
    if (!mapTrack) return;
    mapTrack.style.transform = `translateX(-${mapIndex * 100}%)`;
  }

  if (mapNext && mapItems.length) {
    mapNext.addEventListener("click", () => {
      mapIndex = (mapIndex + 1) % mapItems.length;
      updateMapSlider();
    });
  }

  if (mapPrev && mapItems.length) {
    mapPrev.addEventListener("click", () => {
      mapIndex = mapIndex <= 0 ? mapItems.length - 1 : mapIndex - 1;
      updateMapSlider();
    });
  }

  // =============================================
  // ===== MAP КАРТОЧКИ — drag-скролл мышью =====
  // =============================================
  if (mapCards) {
    let isDown = false,
      startX,
      scrollLeftPos;

    mapCards.addEventListener("mousedown", (e) => {
      isDown = true;
      startX = e.pageX - mapCards.offsetLeft;
      scrollLeftPos = mapCards.scrollLeft;
    });

    mapCards.addEventListener("mouseleave", () => {
      isDown = false;
    });
    mapCards.addEventListener("mouseup", () => {
      isDown = false;
    });

    mapCards.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      mapCards.scrollLeft =
        scrollLeftPos - (e.pageX - mapCards.offsetLeft - startX) * 1.5;
    });

    mapCards.addEventListener("wheel", (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        mapCards.scrollLeft += e.deltaY;
      }
    });
  }

  // =============================================
  // ===== МОДАЛЬНОЕ ОКНО ЗАЯВКИ =====
  // =============================================
  if (appModal && openBtn && closeBtn) {
    openBtn.addEventListener("click", () => {
      appModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });

    closeBtn.addEventListener("click", () => {
      appModal.classList.remove("active");
      document.body.style.overflow = "auto";
    });

    appModal.addEventListener("click", (e) => {
      if (e.target === appModal) {
        appModal.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    });
  }

  // Кнопка "Оставить заявку" в шагах
  if (stepBtn && appModal) {
    stepBtn.addEventListener("click", () => {
      appModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  }

  // =============================================
  // ===== HERO СЛАЙДЕР =====
  // =============================================
  const heroSlides = document.querySelectorAll(".hero__slider .KArtinka");
  let currentSlide = 0;

  if (heroSlides.length > 1) {
    setInterval(() => {
      heroSlides[currentSlide].classList.remove("active");
      currentSlide = (currentSlide + 1) % heroSlides.length;
      heroSlides[currentSlide].classList.add("active");
    }, 5000);
  }
}); // конец DOMContentLoaded

// =============================================
// ===== СКРОЛЛ К СЕКЦИЯМ =====
// Вынесены наружу т.к. вызываются через onclick="" в HTML
// =============================================
function scrollToBlock() {
  document.getElementById("contacts")?.scrollIntoView({ behavior: "smooth" });
}
function scrollToInfo() {
  document.getElementById("MAP-info")?.scrollIntoView({ behavior: "smooth" });
}
function scrollToAdvantages() {
  document.getElementById("advantages")?.scrollIntoView({ behavior: "smooth" });
}
function scrollToLicenses() {
  document.getElementById("licenses")?.scrollIntoView({ behavior: "smooth" });
}

// ===== ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ =====
function openPrivacy() {
  const m = document.getElementById("privacyModal");
  if (m) {
    m.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}
function closePrivacy() {
  const m = document.getElementById("privacyModal");
  if (m) {
    m.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}
// Клик на фон закрывает
document.getElementById("privacyModal")?.addEventListener("click", (e) => {
  if (e.target.id === "privacyModal") closePrivacy();
});
