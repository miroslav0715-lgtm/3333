// Слайдер
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;
let autoSlideInterval;

prevButton.addEventListener('click', () => {
    clearInterval(autoSlideInterval);
    showPreviousSlide();
});

nextButton.addEventListener('click', () => {
    clearInterval(autoSlideInterval);
    showNextSlide();
});

function showPreviousSlide() {
    slideIndex = (slideIndex - 1 + slideCount) % slideCount;
    updateSlider();
}

function showNextSlide() {
    slideIndex = (slideIndex + 1) % slideCount;
    updateSlider();
}

function updateSlider() {
    const offset = -slideIndex * 100;
    slider.style.transform = `translateX(${offset}%)`;
}

// Автопрокрутка с паузой при наведении
function startAutoSlide() {
    autoSlideInterval = setInterval(showNextSlide, 3500);
}

slider.parentElement.addEventListener('mouseenter', () => {
    clearInterval(autoSlideInterval);
});

slider.parentElement.addEventListener('mouseleave', startAutoSlide);

startAutoSlide();

// Полноэкранный режим для изображений
function openFullscreenImage(element) {
    const fullscreenContainer = document.getElementById('fullscreen-container');
    const fullscreenImage = document.getElementById('fullscreen-image');
    fullscreenImage.src = element.src;
    fullscreenContainer.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeFullscreenImage() {
    const fullscreenContainer = document.getElementById('fullscreen-container');
    fullscreenContainer.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Анимация рецептов при скролле
const recipes = document.querySelectorAll('.recipe');

function animateRecipes() {
    recipes.forEach(recipe => {
        const rect = recipe.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            recipe.classList.add('animate');
        }
    });
}

// Изначально скрываем рецепты
recipes.forEach(recipe => {
    recipe.style.opacity = '0';
    recipe.style.transform = 'translateY(30px)';
    recipe.style.transition = 'opacity 0.6s, transform 0.6s';
});

// Кнопка "Наверх"
window.onscroll = function() {
    scrollFunction();
    animateRecipes();
};

function scrollFunction() {
    const button = document.getElementById('scrollToTopButton');
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        button.style.display = 'block';
    } else {
        button.style.display = 'none';
    }
}

document.getElementById('scrollToTopButton').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Анимация при загрузке
window.addEventListener('load', function() {
    animateRecipes();
    
    // Анимация появления десертов в галерее
    const desserts = document.querySelectorAll('.dessert');
    desserts.forEach((dessert, index) => {
        setTimeout(() => {
            dessert.style.opacity = '1';
            dessert.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Эффект для элементов десертов
document.querySelectorAll('.dessert').forEach(dessert => {
    dessert.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) rotate(2deg)';
    });
    dessert.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0)';
    });
});