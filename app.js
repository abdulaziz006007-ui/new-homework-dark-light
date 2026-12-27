// Elementlarni tanlab olamiz
const body = document.querySelector("body");
const moonBtn = document.querySelector(".moonbtn");
const sunBtn = document.querySelector(".sunbtn");
const LightMenuBtn = document.querySelector(".white-menubtn");
const DarkMenuBtn = document.querySelector(".black-menubtn");
// const closeBtn = document.querySelector(".close-btn");
const navMenu = document.querySelector("menu");
let img = document.querySelector("#iccon");
let menuImg = document.querySelector("#menu-icon");

// Oy bosilsa: dark mode yonadi, quyosh chiqadi
moonBtn.addEventListener("click", function () {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    img.setAttribute("src", "./img/tolight.svg");
  } else {
    img.setAttribute("src", "./img/todark.svg");
  }
  if (body.classList.contains("dark")) {
    menuImg.setAttribute("src", "./img/menubtn.svg");
  } else {
    menuImg.setAttribute("src", "./img/menuforlight.png");
  }
  //   moonBtn.classList.add("hidden");
  //   menuBtn.style.display = "none";
  //   menuBtnDark.style.display = "block";
  //   sunBtn.classList.remove("hidden");
});
