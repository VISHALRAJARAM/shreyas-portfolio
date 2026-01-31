document.getElementById("year").textContent = new Date().getFullYear();

let index = 0;
const slides = document.getElementById("slides");

function moveSlide(dir) {
  const total = slides.children.length;
  index = (index + dir + total) % total;
  slides.style.transform = `translateX(-${index * 100}%)`;
}
