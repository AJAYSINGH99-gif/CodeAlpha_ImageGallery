const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

let currentIndex = 0;

function openBox(img) {
  lightbox.style.display = "flex";
  lightboxImg.src = img.src;

  images.forEach((image, index) => {
    if (image.src === img.src) {
      currentIndex = index;
    }
  });
}

function closeBox() {
  lightbox.style.display = "none";
}

function nextImage() {
  currentIndex++;

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  lightboxImg.src = images[currentIndex].src;
}

function prevImage() {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  lightboxImg.src = images[currentIndex].src;
}

lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) {
    closeBox();
  }
});

document.addEventListener("keydown", function (e) {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
    if (e.key === "Escape") closeBox();
  }
});
