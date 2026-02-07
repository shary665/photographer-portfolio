// @ts-nocheck




// add event on mulitple elements

function addEventOnElements(elements, event, callback) {
  elements.forEach(element => {
    element.addEventListener(event, callback);
  });
}


// PRELOADING

const loadingElement = document.querySelector("[data-loading]")

window.addEventListener("load", () => {
  loadingElement.classList.add("loaded");
  this.document.body.classList.remove("active");
})

// Mobile Nav Toggle

const [navTogglers, navLinks, navbar, overlay] = [
  document.querySelectorAll("[data-nav-toggler]"),
  document.querySelectorAll("[data-nav-link]"),
  document.querySelector("[data-navbar]"),
  document.querySelector("[data-overlay]")
];

const toggleNav = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("active");
}

addEventOnElements(navTogglers, 'click', toggleNav);

const closenav = function () {
  navbar.classList.remove("active");
  overlay.classList.remove("active");
  document.body.classList.remove("active");
}

addEventOnElements(navLinks, 'click', closenav);


const header = document.querySelector("[data-header]");

const activeElementOnScroll = function () {
  if (window.scrollY > 50) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
}

window.addEventListener("scroll", activeElementOnScroll);



const letterBoxes = document.querySelectorAll("[data-letter-effect]");

let activeLetterBoxIndex = 0;
let lastActiveLetterBoxIndex = 0;
let totalLetterBoxDelay = 0;

const setLetterEffect = function () {

  // loop through all letter boxes
  for (let i = 0; i < letterBoxes.length; i++) {
    // set initial animation delay
    let letterAnimationDelay = 0;

    // get all character from the current letter box
    const letters = letterBoxes[i].textContent.trim();
    // remove all character from the current letter box
    letterBoxes[i].textContent = "";

    // loop through all letters
    for (let j = 0; j < letters.length; j++) {

      // create a span
      const span = document.createElement("span");

      // set animation delay on span
      span.style.animationDelay = `${letterAnimationDelay}s`;

      // set the "in" class on the span, if current letter box is active
      // otherwise class is "out"
      if (i === activeLetterBoxIndex) {
        span.classList.add("in");
      } else {
        span.classList.add("out");
      }

      // pass current letter into span
      span.textContent = letters[j];

      // add space class on span, when current letter contain space
      if (letters[j] === " ") span.classList.add("space");

      // pass the span on current letter box
      letterBoxes[i].appendChild(span);

      // skip letterAnimationDelay when loop is in the last index
      if (j >= letters.length - 1) break;
      // otherwise update
      letterAnimationDelay += 0.05;

    }

    // get total delay of active letter box
    if (i === activeLetterBoxIndex) {
      totalLetterBoxDelay = Number(letterAnimationDelay.toFixed(2));
    }

    // add active class on last active letter box
    if (i === lastActiveLetterBoxIndex) {
      letterBoxes[i].classList.add("active");
    } else {
      letterBoxes[i].classList.remove("active");
    }

  }

  setTimeout(function () {
    lastActiveLetterBoxIndex = activeLetterBoxIndex;

    // update activeLetterBoxIndex based on total letter boxes
    activeLetterBoxIndex >= letterBoxes.length - 1 ? activeLetterBoxIndex = 0 : activeLetterBoxIndex++;

    setLetterEffect();
  }, (totalLetterBoxDelay * 1000) + 3000);

}

// call the letter effect function after window loaded
window.addEventListener("load", setLetterEffect);


/**
 * Back To Top Button
 */

const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll",()=>{
  const bodyHeight = document.documentElement.scrollHeight;
  const windowHeight = window.innerHeight;
  const scrollEndPos =  bodyHeight - windowHeight;
  const totalScrollPercent  = (window.scrollY / scrollEndPos) * 100;
  backTopBtn.innerText = `${totalScrollPercent.toFixed(0)}%`;
  if(window.scrollY > 5){
    backTopBtn.classList.add("show");

  }else{
    backTopBtn.classList.remove("show");
  }
});

/**
 * REVEALED ON SCROLL
 */

const revealElements = document.querySelectorAll("[data-reveal]");

const scrollRevel = function(){
  for (let i = 0; i < revealElements.length; i++) {
    const elementIsInScreen = revealElements[i].getBoundingClientRect().top < window.innerHeight / 1.15;

    if(elementIsInScreen){
      revealElements[i].classList.add("revealed");
    }
    else{
      revealElements[i].classList.remove("revealed");
    }
  }
}

window.addEventListener("scroll",scrollRevel);
scrollRevel();


/**
 * CUSTOM CURSOR
 */

const cursor = document.querySelector("[data-cursor]");
const anchorElements = document.querySelectorAll("a");
const buttons = document.querySelectorAll("button");

document.body.addEventListener("mousemove",(e)=>{
setTimeout(function(){
  cursor.style.top = `${e.clientY}px`;
  cursor.style.left = `${e.clientX}px`;
},100);
});

const hoverActive = function(){
  cursor.classList.add("hovered")
}
const hoverdisabled = function(){
  cursor.classList.remove("hovered")
}

//add hover

addEventOnElements(anchorElements,"mouseover",hoverActive);
addEventOnElements(anchorElements,"mouseout",hoverdisabled);
addEventOnElements(buttons,"mouseover",hoverActive);
addEventOnElements(buttons,"mouseout",hoverdisabled);


document.body.addEventListener("mouseout",()=>{
  cursor.classList.add("disabled");
})
document.body.addEventListener("mouseover",()=>{
  cursor.classList.remove("disabled");
})