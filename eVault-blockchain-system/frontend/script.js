function openLogin() {
  const modal = document.getElementById("loginModal");
  if (modal) modal.style.display = "flex";
}

function closeLogin() {
  const modal = document.getElementById("loginModal");
  if (modal) modal.style.display = "none";
}

window.onclick = function(event) {
  const modal = document.getElementById("loginModal");
  if (modal && event.target === modal) {
    closeLogin();
  }
};

// LOOP TYPING EFFECT
const text = "Secure Your Legal Documents";
let index = 0;
let isDeleting = false;
const speed = 100;

function typeEffect() {
  const el = document.getElementById("typing");
  if (!el) return;

  if (!isDeleting) {
    el.innerHTML = text.substring(0, index++);
  } else {
    el.innerHTML = text.substring(0, index--);
  }

  if (index === text.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1200);
    return;
  }

  if (index === 0) {
    isDeleting = false;
  }

  setTimeout(typeEffect, isDeleting ? 50 : speed);
}

window.addEventListener("load", typeEffect);
