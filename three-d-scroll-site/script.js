const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalText = document.getElementById("modalText");
const modalBtn = document.getElementById("modalBtn");
const images = document.getElementById(".gallery img");

images.onbeforematch(img => {
    img.addEventListener("click", fancation)
})