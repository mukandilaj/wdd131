document.getElementById("currentyear").textContent = new Date().getFullYear();

document.getElementById("lastModified").textContent = document.lastModified;

const menuButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

function toggleMenu() {
    navigation.classList.toggle("open");
    menuButton.classList.toggle("open");
}

menuButton.addEventListener("click", toggleMenu);