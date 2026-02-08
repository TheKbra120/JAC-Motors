const track = document.getElementById('track');
const btnNext = document.getElementById('btnNext');
const btnPrev = document.getElementById('btnPrev');
const slides = document.querySelectorAll('.slide');

let index = 0;

function updateSlider() {
    track.style.transform = `translateX(-${index * 100}%)`;
}

btnNext.addEventListener('click', () => {
    index++;
    if (index >= slides.length) index = 0;
    updateSlider();
});

btnPrev.addEventListener('click', () => {
    index--;
    if (index < 0) index = slides.length - 1;
    updateSlider();
});

// Auto-play cada 6 segundos
setInterval(() => {
    index++;
    if (index >= slides.length) index = 0;
    updateSlider();
}, 6000);