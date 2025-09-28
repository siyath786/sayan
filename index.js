document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".seconddiv .bdayimg", {
    y: -1400,
    duration: 2,
    opacity: 0,
    ease: "bounce.inOut",
  });
  gsap.from(".thirddiv li", {
    y: -45,
    opacity: 0,
    duration: 0.8,
    delay: 1,
    stagger: 0.5,
    ease: "elastic.out",
  });
  gsap.from(".imgcont", {
    y: -400,
    duration: 2,
    opacity: 0,
  });

  gsap.to(".seconddiv .bdayimg", {
    y: -1400,
    duration: 4,
    opacity: 0,
    delay: 5,
    ease: "elastic.inOut",
  });
  gsap.to(".thirddiv", {
    y: 1400,
    duration: 4,
    opacity: 0,
    delay: 5,
    ease: "elastic.inOut",
  });
  gsap.from(".notes", {
    x: -1000,
    duration: 2,
    opacity: 1,
    delay: 7,
    ease: "bounce.inOut",
  });
  gsap.from(".banner", {
    y: -1000,
    duration: 2,
    opacity: 1,
    delay: 7,
    ease: "elastic",
  });
});

let butt1 = document.querySelector(".butt1");
let maindiv = document.querySelector(".maindiv");
let lightbutt = document.querySelector(".lightbutt");
let lightbutt1 = document.querySelector(".lightbutt1");
let bdayimg = document.querySelector(".bdayimg");
let imgcont = document.querySelector(".imgcont");
let cont1 = document.querySelector(".cont1");
let cont0 = document.querySelector(".cont0");
let bulb1 = document.querySelector(".bulb1");
let bulb2 = document.querySelector(".bulb2");
let bulb3 = document.querySelector(".bulb3");
let bulb4 = document.querySelector(".bulb4");
let bulb5 = document.querySelector(".bulb5");
let bulb6 = document.querySelector(".bulb6");
let bulb7 = document.querySelector(".bulb7");
let bulb8 = document.querySelector(".bulb8");
let secondiv = document.querySelector(".secondiv");
let thirddiv = document.querySelector(".thirddiv");
let notes = document.querySelector(".notes");
let song = document.querySelector(".song");
// runs only once
lightbutt.addEventListener("click", function () {
  song.play();
});
