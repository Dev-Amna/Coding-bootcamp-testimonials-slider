document.addEventListener('DOMContentLoaded', function() {
    const textSlides = document.querySelectorAll('.review-box .review-slide');
    const photoSlides = document.querySelectorAll('.photo-box .review-slide');
    const prevBtn = document.querySelector('.ctrl-prev');
    const nextBtn = document.querySelector('.ctrl-next');
    let index = 0;

    function showSlide(i) {
        textSlides.forEach(s => s.classList.remove('show'));
        photoSlides.forEach(s => s.classList.remove('show'));
        textSlides[i].classList.add('show');
        photoSlides[i].classList.add('show');
    }

    function nextSlide() {
        index = (index + 1) % textSlides.length;
        showSlide(index);
    }

    function prevSlide() {
        index = (index - 1 + textSlides.length) % textSlides.length;
        showSlide(index);
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    showSlide(0);
});
