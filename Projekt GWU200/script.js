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
    signupModal.classList.remove("active");
  }
});

// 6. Hindra att sidan laddas om när man skickar formuläret
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Försöker logga in...");
  loginModal.classList.remove("active");
});
// --- REGISTRERING ---
const signupButtons = document.querySelectorAll(".signup-btn");
const signupModal = document.getElementById("signup-modal");
const closeRegisterModal = document.getElementById("close-signup-modal");
const signupForm = signupModal.querySelector(".modal-form");

// Öppna registreringspopupen
signupButtons.forEach((button) => {
  button.addEventListener("click", () => {
    signupModal.classList.add("active");
  });
});

// Stäng när man klickar på krysset (×)
closeRegisterModal.addEventListener("click", () => {
  signupModal.classList.remove("active");
});

// Stäng när man klickar utanför rutan
signupModal.addEventListener("click", (event) => {
  if (event.target === signupModal) {
    signupModal.classList.remove("active");
  }
});

// Hindra att sidan laddas om när man skickar formuläret
signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Försöker registrera...");
  signupModal.classList.remove("active");
});