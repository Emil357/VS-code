// 1. Hämta elementen vi behöver
const loginButtons = document.querySelectorAll(".login-btn");
const loginModal = document.getElementById("login-modal");
const closeLoginModal = document.getElementById("close-login-modal");
const loginForm = loginModal.querySelector(".modal-form");

// 2. Öppna popupen när man klickar på någon av "Logga in"-knapparna
loginButtons.forEach((button) => {
  button.addEventListener("click", () => {
    loginModal.classList.add("active");
  });
});

// 3. Stäng popupen när man klickar på krysset (×)
closeLoginModal.addEventListener("click", () => {
  loginModal.classList.remove("active");
});

// 4. Stäng popupen om man klickar på den mörka bakgrunden utanför rutan
loginModal.addEventListener("click", (event) => {
  if (event.target === loginModal) {
    loginModal.classList.remove("active");
  }
});

// 5. Stäng popupen om man trycker på Escape-tangenten
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    loginModal.classList.remove("active");
    registerModal.classList.remove("active");
  }
});

// 6. Hindra att sidan laddas om när man skickar formuläret
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Försöker logga in...");
  loginModal.classList.remove("active");
});
// --- REGISTRERING ---
const registerButtons = document.querySelectorAll(".register-btn");
const registerModal = document.getElementById("register-modal");
const closeRegisterModal = document.getElementById("close-register-modal");
const registerForm = registerModal.querySelector(".modal-form");

// Öppna registreringspopupen
registerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    registerModal.classList.add("active");
  });
});

// Stäng när man klickar på krysset (×)
closeRegisterModal.addEventListener("click", () => {
  registerModal.classList.remove("active");
});

// Stäng när man klickar utanför rutan
registerModal.addEventListener("click", (event) => {
  if (event.target === registerModal) {
    registerModal.classList.remove("active");
  }
});

// Hindra att sidan laddas om när man skickar formuläret
registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Försöker registrera...");
  registerModal.classList.remove("active");
});