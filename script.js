const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const modalTriggers = document.querySelectorAll("[data-modal-target]");
const closeButtons = document.querySelectorAll("[data-modal-close]");

const openModal = (modal) => {
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeModal = (modal) => {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

modalTriggers.forEach((trigger) => {
  const showTargetModal = () => {
    const modal = document.querySelector(`#${trigger.dataset.modalTarget}`);
    openModal(modal);
  };

  trigger.addEventListener("click", showTargetModal);
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showTargetModal();
    }
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    closeModal(button.closest(".modal"));
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal(document.querySelector(".modal.is-open"));
  }
});
