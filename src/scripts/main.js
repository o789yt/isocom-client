import sendFormViaSubmit from "./send-mail";

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("sliderDots");
let currentSlide = 0;
let slideInterval;

function createDots() {
  slides.forEach((_, idx) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (idx === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });
}

function goToSlide(n) {
  slides[currentSlide].classList.remove("active");
  const dots = document.querySelectorAll(".dot");
  if (dots[currentSlide]) dots[currentSlide].classList.remove("active");
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  if (dots[currentSlide]) dots[currentSlide].classList.add("active");
  resetInterval();
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 5000);
}

if (slides.length) {
  createDots();
  resetInterval();
}

const modalCatalog = document.createElement("div");
modalCatalog.className = "modal-catalog";
modalCatalog.innerHTML = `
    <div class="modal-catalog__content">
        <span class="modal-catalog__close">&times;</span>
        <div class="modal-catalog__body"></div>
    </div>
`;
document.body.appendChild(modalCatalog);

const modalBody = modalCatalog.querySelector(".modal-catalog__body");
const closeBtn = modalCatalog.querySelector(".modal-catalog__close");

function openCatalogModal(contentId) {
  const contentSource = document.getElementById(contentId);
  if (contentSource) {
    modalBody.innerHTML = contentSource.innerHTML;
    modalCatalog.classList.add("active");
    document.body.style.overflow = "hidden";
  } else {
    console.error("Контент не найден:", contentId);
  }
}

function closeCatalogModal() {
  modalCatalog.classList.remove("active");
  document.body.style.overflow = "";
}

closeBtn.addEventListener("click", closeCatalogModal);
modalCatalog.addEventListener("click", (e) => {
  if (e.target === modalCatalog) closeCatalogModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalCatalog.classList.contains("active"))
    closeCatalogModal();
});

document.querySelectorAll(".catalog-card").forEach((card) => {
  card.addEventListener("click", () => {
    const categoryId = card.dataset.categoryId;
    if (categoryId) openCatalogModal(`modal-content-${categoryId}`);
  });
});

document.querySelectorAll(".app-item").forEach((item) => {
  item.addEventListener("click", (e) => {
    e.stopPropagation();
    const appId = item.dataset.appId;
    if (appId) openCatalogModal(`app-modal-${appId}`);
  });
});

const mainForm = document.getElementById("callback-form");
const mainFeedback = document.getElementById("form-feedback");

if (mainForm) {
  mainForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name")?.value.trim();
    const phone = document.getElementById("phone")?.value.trim();
    if (!name || !phone) {
      mainFeedback.innerHTML =
        '<span style="color:#e06c4e;">❌ Пожалуйста, заполните имя и телефон.</span>';
      setTimeout(() => (mainFeedback.innerHTML = ""), 3000);
      return;
    }
    const submitBtn = mainForm.querySelector('button[type="submit"]');
    await sendFormViaSubmit(mainForm, mainFeedback, submitBtn);
  });
}

const modalFormElement = document.getElementById("modalFormSubmit");
const modalFeedback = document.getElementById("modalFeedback");

if (modalFormElement) {
  modalFormElement.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("modalName")?.value.trim();
    const phone = document.getElementById("modalPhone")?.value.trim();
    if (!name || !phone) {
      modalFeedback.innerHTML =
        '<span style="color:#e06c4e;">❌ Пожалуйста, заполните имя и телефон.</span>';
      setTimeout(() => (modalFeedback.innerHTML = ""), 3000);
      return;
    }
    const submitBtn = modalFormElement.querySelector('button[type="submit"]');
    const success = await sendFormViaSubmit(
      modalFormElement,
      modalFeedback,
      submitBtn,
    );
    if (success) {
      setTimeout(() => {
        const modal = document.getElementById("modalForm");
        if (modal) modal.style.display = "none";
        modalFeedback.innerHTML = "";
      }, 2000);
    }
  });
}

const modal = document.getElementById("modalForm");
const openBtns = document.querySelectorAll(".open-modal-trigger");
const closeModalBtn = document.getElementById("closeModal");

openBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    if (modal) modal.style.display = "flex";
  });
});
if (closeModalBtn)
  closeModalBtn.onclick = () => {
    if (modal) modal.style.display = "none";
  };
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = this.getAttribute("href");
    if (target === "#" || target === "") return;
    const el = document.querySelector(target);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  });
});
