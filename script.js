"use strict";
  
// Preloader
window.addEventListener('load', () => {
  document.querySelector('.preloader').style.display = 'none';
});

// Navigation
const nav = document.querySelector('.nav');
const navList = nav.querySelectorAll('li');
const allSection = document.querySelectorAll('.section');
const navTogglerBtn = document.querySelector('.nav-toggler');
const aside = document.querySelector('.aside');

function removeBackSection() {
  for (let i = 0; i < allSection.length; i++) {
      allSection[i].classList.remove('back-section');
  }
}

function addBackSection(num) {
  allSection[num].classList.add('back-section');
}

function showSection(element) {
  for (let i = 0; i < allSection.length; i++) {
      allSection[i].classList.remove('active');
  }
  const target = element.getAttribute('href').split('#')[1];
  document.querySelector('#' + target).classList.add('active');
}

function updateNav(element) {
  for (let i = 0; i < navList.length; i++) {
      navList[i].querySelector('a').classList.remove('active');
      const target = element.getAttribute('href').split('#')[1];
      if (target === navList[i].querySelector('a').getAttribute('href').split('#')[1]) {
          navList[i].querySelector('a').classList.add('active');
      }
  }
}

for (let i = 0; i < navList.length; i++) {
  const a = navList[i].querySelector('a');
  a.addEventListener('click', function(e) {
      e.preventDefault();
      removeBackSection();
      for (let j = 0; j < navList.length; j++) {
          if (navList[j].querySelector('a').classList.contains('active')) {
              addBackSection(j);
          }
      }
      showSection(this);
      updateNav(this);
      if (window.innerWidth < 1200) {
          asideSectionTogglerBtn();
      }
  });
}

// Nav Toggler
navTogglerBtn.addEventListener('click', () => {
  asideSectionTogglerBtn();
});

function asideSectionTogglerBtn() {
  aside.classList.toggle('open');
  navTogglerBtn.classList.toggle('open');
  for (let i = 0; i < allSection.length; i++) {
      allSection[i].classList.toggle('open');
  }
}

// Typing Animation
const typingElement = document.querySelector('.typing');
const texts = ['Software Developer', 'Web Developer', 'ML Enthusiast', 'Problem Solver'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentText = texts[textIndex];
  
  if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
  } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
  }

  if (!isDeleting && charIndex === currentText.length) {
      setTimeout(() => isDeleting = true, 2000);
  } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
  }

  const speed = isDeleting ? 50 : 100;
  setTimeout(type, speed);
}

type();

// Contact Form
const contactForm = document.getElementById('contact-form');
const toast = document.querySelector('.toast-notification');
const closeIcon = toast.querySelector('.close');
const progress = toast.querySelector('.progress');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Show toast
  toast.classList.add('active');
  progress.classList.add('active');

  // Hide toast after 5 seconds
  setTimeout(() => {
      toast.classList.remove('active');
      progress.classList.remove('active');
      contactForm.reset();
  }, 5000);
});

closeIcon.addEventListener('click', () => {
  toast.classList.remove('active');
  progress.classList.remove('active');
});

// Download CV
document.getElementById('download-cv').addEventListener('click', (e) => {
  e.preventDefault();
  alert('CV download functionality would be implemented here!');
});