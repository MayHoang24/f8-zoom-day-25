const container = document.querySelector(".slideshow-container");
const track = document.querySelector(".slides-track");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const pagination = document.querySelector(".pagination");

// Link hình ảnh
const slideImages = [
    "./asets/img/slideshow-01.jpg",
    "./asets/img/slideshow-02.jpg",
    "./asets/img/slideshow-03.jpg",
    "./asets/img/slideshow-04.jpg",
    "./asets/img/slideshow-05.jpg",
    "./asets/img/slideshow-06.jpg",
];

const n = slideImages.length;
let currentIndex = 1;
let isTransitioning = false;
let autoplayInterval;

// Tạo slide thực tế
slideImages.forEach((src, index) => {
    const slide = document.createElement("div");
    slide.classList.add("slide");
    slide.dataset.index = index;
    const img = document.createElement("img");
    img.src = src;
    slide.appendChild(img);
    track.appendChild(slide);
});

const slides = document.querySelectorAll(".slide");

// Tạo bản sao
const firstClone = slides[0].cloneNode(true);
firstClone.classList.add("clone");
const lastClone = slides[n - 1].cloneNode(true);
lastClone.classList.add("clone");

track.prepend(lastClone);
track.append(firstClone);

// Vị trí ban đầu
track.style.transform = `translateX(-${currentIndex * 100}%)`;

// Tạo dấu chấm
for (let i = 0; i < n; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.dataset.index = i;
    pagination.appendChild(dot);
    dot.addEventListener("click", () => {
        if (isTransitioning) return;
        const targetIndex = parseInt(dot.dataset.index) + 1;
        moveToIndex(targetIndex);
    });
}
const dots = document.querySelectorAll(".dot");
updateDots();

function moveToIndex(index, withTransition = true) {
    if (withTransition) {
        track.style.transition = "transform 0.5s ease";
    } else {
        track.style.transition = "none";
    }
    track.style.transform = `translateX(-${index * 100}%)`;
    currentIndex = index;
    updateDots();
}

function handleTransitionEnd() {
    isTransitioning = false;
    if (currentIndex === n + 1) {
        moveToIndex(1, false);
    } else if (currentIndex === 0) {
        moveToIndex(n, false);
    }
}

function nextSlide() {
    if (isTransitioning) return;
    isTransitioning = true;
    moveToIndex(currentIndex + 1);
}

function prevSlide() {
    if (isTransitioning) return;
    isTransitioning = true;
    moveToIndex(currentIndex - 1);
}

function updateDots() {
    dots.forEach((d) => d.classList.remove("active"));
    const dotIndex = (currentIndex - 1 + n) % n; // Đảm bảo trong khoảng từ 0 đến n-1
    dots[dotIndex].classList.add("active");
}

// lắng nghe event
nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);
track.addEventListener("transitionend", handleTransitionEnd);

// tự động chạy
function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 3000);
}

function stopAutoplay() {
    clearInterval(autoplayInterval);
}

container.addEventListener("mouseenter", stopAutoplay);
container.addEventListener("mouseleave", startAutoplay);

startAutoplay();
