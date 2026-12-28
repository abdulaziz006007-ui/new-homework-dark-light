//========================== Elementlar============================================================
const body = document.querySelector("body");
const moonBtn = document.querySelector(".moonbtn");
const DarkMenuBtn = document.querySelector(".black-menubtn");
const closeBtn = document.querySelector(".close-btn");
const navMenu = document.querySelector(".menu");
const img = document.querySelector("#iccon");
const menuImg = document.querySelector("#menu-icon");
const closeImg = document.querySelector("#close");
const firstWrapper = document.querySelector(".main-first-boxes");
const mainThirdBoxes = document.querySelector(".main-third-boxes");
const mainFourthBoxes = document.querySelector(".main-fourth-boxes");

// ==============================import arrays=====================================================

import { boxes } from "./arrays.js";
import { gifts } from "./arrays.js";
import { newGifts } from "./arrays.js";

//========================= first boxes=====================================================

boxes.forEach((item) => {
  firstWrapper.innerHTML += `
    <div class="little-box">
      <img src="${item.img}" />
      <h3 class="little-box-title">${item.title}</h3>
      <p class="text">${item.text}</p>
      </div>
      `;
});

// ===========================third boxes=========================================
gifts.forEach((gift) => {
  mainThirdBoxes.innerHTML += `
        <div class="box-for-gifts">
        <button class="heartbtn">
        <img class="heart" src="./img/yurakcha-ichi-oq.png" />
          </button>
    
          <img src="${gift.img}" alt="" />
          
          <h3 class="little-box-title cost">${gift.price}</h3>
          <p class="text cost">${gift.name}</p>
          </div>
          `;
});
// =============================fourth boxes====================================

newGifts.forEach((one) => {
  mainFourthBoxes.innerHTML += `
       <div class="fourth-gift-box">
                <div class="redcircle">
                  <img src="${one.src}" alt="">
                </div>
                <h3 class="little-box-title redtitle">${one.cost}</h3>
                <p class="text">${one.title}</p>
                <button class="gold">
                  <img src="./img/wihite;ine-heart.png" alt="" class="golden">
                </button>

              </div>
          `;
});

// ======================Oy bosilsa: dark mode yonadi, quyosh chiqadi=====================

moonBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    img.setAttribute("src", "./img/tolight.svg");
    menuImg.setAttribute("src", "./img/menubtn.svg");
    closeImg.setAttribute("src", "./img/xbtn.svg");
  } else {
    img.setAttribute("src", "./img/todark.svg");
    menuImg.setAttribute("src", "./img/menuforlight.png");
    closeImg.setAttribute("src", "./img/qoraX.png");
  }
});

//================== menu paydo bolib yoqolishi===========================================

DarkMenuBtn.addEventListener("click", () => {
  navMenu.style.display = "flex";
});
closeBtn.addEventListener("click", () => {
  navMenu.style.display = "none";
});
// =======================yurakcha========================================
const yurakbtn = document.querySelectorAll(".heartbtn");
const yurak = document.querySelectorAll(".heart");

yurakbtn.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    if (yurak[index].getAttribute("src") == "./img/yurakcha-ichi-oq.png") {
      yurak[index].setAttribute("src", "./img/redheart.png");
    } else {
      yurak[index].setAttribute("src", "./img/yurakcha-ichi-oq.png");
    }
  });
});

const goldbtn = document.querySelectorAll(".gold");
const gold = document.querySelectorAll(".golden");

goldbtn.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    gold[index].classList.toggle("gold2");
    if (gold[index].getAttribute("src") == "./img/wihite;ine-heart.png") {
      gold[index].setAttribute("src", "./img/gold.png");
    } else {
      gold[index].setAttribute("src", "./img/wihite;ine-heart.png");
    }
  });
});
