
const titles = [
  "IT Support Specialist",
  "Network Administrator",
  "Cybersecurity Enthusiast",
  "Web Developer"
];

let titleIndex = 0;
let charIndex = 0;

const typingElement = document.getElementById("typing");

function typeEffect() {

  if (charIndex < titles[titleIndex].length) {

    typingElement.textContent +=
      titles[titleIndex].charAt(charIndex);

    charIndex++;

    setTimeout(typeEffect, 100);

  } else {

    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {

  if (charIndex > 0) {

    typingElement.textContent =
      titles[titleIndex].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(eraseEffect, 50);

  } else {

    titleIndex++;

    if (titleIndex >= titles.length) {
      titleIndex = 0;
    }

    setTimeout(typeEffect, 300);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  typeEffect();
});
