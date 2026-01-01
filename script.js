"use strict";
  
const lightRadio = document.getElementById("light");
const darkRadio = document.getElementById("dark");

lightRadio.addEventListener("change", () => {
  document.documentElement.setAttribute("data-theme", "light");
});

darkRadio.addEventListener("change", () => {
  document.documentElement.setAttribute("data-theme", "dark");
});
