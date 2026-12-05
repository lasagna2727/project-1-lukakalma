const burgerOpenBtn = document.getElementById("burgerOpenBtn");
const burgerCancelBtn = document.getElementById("burgerCancelBtn");
const mobileMenu = document.getElementById("mobileMenu");

function openMenu() {
    mobileMenu.classList.add("active");
}

function closeMenu() {
    mobileMenu.classList.remove("active");
}

burgerOpenBtn.addEventListener("click", openMenu);
burgerCancelBtn.addEventListener("click", closeMenu);