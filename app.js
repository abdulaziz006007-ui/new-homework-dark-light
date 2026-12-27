// Elementlar
const body = document.querySelector("body");
const moonBtn = document.querySelector(".moonbtn");
const DarkMenuBtn = document.querySelector(".black-menubtn");
const closeBtn = document.querySelector(".close-btn");
const navMenu = document.querySelector(".menu");
let img = document.querySelector("#iccon");
let menuImg = document.querySelector("#menu-icon");
let closeImg=document.querySelector("#close")



// Oy bosilsa: dark mode yonadi, quyosh chiqadi

moonBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    img.setAttribute("src", "./img/tolight.svg");
    menuImg.setAttribute("src", "./img/menubtn.svg");
    closeImg.setAttribute("src", "./img/xbtn.svg")
  } else {
    img.setAttribute("src", "./img/todark.svg");
    menuImg.setAttribute("src", "./img/menuforlight.png");
    closeImg.setAttribute("src", "./img/qoraX.png")
  }
});

// menu paydo bolib yoqolishi
DarkMenuBtn.addEventListener("click", () => {
  navMenu.style.display = "flex";
});
closeBtn.addEventListener("click", () => {
  navMenu.style.display = "none";
});
