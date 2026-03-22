(function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 6 + 's';
        p.style.animationDuration = (4 + Math.random() * 4) + 's';
        p.style.width = p.style.height = (2 + Math.random() * 3) + 'px';
        container.appendChild(p);
    }
})();

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function goToSlide(index) {
    if (index === currentSlide || index < 0 || index >= slides.length) return;

    const direction = index > currentSlide ? 1 : -1;

    slides[currentSlide].classList.remove('slide-active');
    slides[currentSlide].classList.add(direction > 0 ? 'slide-exit-left' : '');
    slides[currentSlide].style.transform = direction > 0
        ? 'translateX(-80px) rotateY(8deg) scale(0.9)'
        : 'translateX(80px) rotateY(-8deg) scale(0.9)';
    slides[currentSlide].style.opacity = '0';
    slides[currentSlide].style.pointerEvents = 'none';

    slides[index].style.transform = direction > 0
        ? 'translateX(80px) rotateY(-8deg) scale(0.9)'
        : 'translateX(-80px) rotateY(8deg) scale(0.9)';
    slides[index].style.opacity = '0';

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            slides[index].classList.add('slide-active');
            slides[index].style.transform = '';
            slides[index].style.opacity = '';
            slides[index].style.pointerEvents = '';
        });
    });

    dots[currentSlide].classList.remove('dot-active');
    dots[index].classList.add('dot-active');

    currentSlide = index;

    if (index === 1) {
        document.querySelectorAll('.contact-item').forEach(item => {
            item.style.animation = 'none';
            item.offsetHeight; // reflow
            item.style.animation = '';
        });
    }
}

document.getElementById('startBtn').addEventListener('click', () => goToSlide(1));
document.getElementById('backBtn').addEventListener('click', () => goToSlide(0));
document.getElementById('nextBtn').addEventListener('click', () => goToSlide(2));
document.getElementById('restartBtn').addEventListener('click', () => goToSlide(0));

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.dataset.slide));
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        goToSlide(currentSlide + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        goToSlide(currentSlide - 1);
    }
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 60) {
        if (diff > 0) goToSlide(currentSlide + 1);
        else goToSlide(currentSlide - 1);
    }
}, { passive: true });

function showToast(icon, message) {
    const toast = document.getElementById('toast');
    const toastIcon = document.getElementById('toastIcon');
    const toastMsg = document.getElementById('toastMsg');

    toastIcon.className = 'ti ti-' + icon;
    toastMsg.textContent = message;

    toast.classList.add('show');

    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

const actions = {
    user: {
        icon: 'user-check',
        message: '👋 Привіт! Мене звати Михайло!',
    },
    mail: {
        icon: 'mail-check',
        message: '📧 Пошта скопійована!',
        action: () => {
            navigator.clipboard.writeText('krivenkomihailo3@gmail.com').catch(() => {});
        }
    },
    github: {
        icon: 'brand-github',
        message: '🚀 Відкриваю GitHub...',
        action: () => {
            setTimeout(() => {
                window.open('https://github.com/Doors5Misha44444e', '_blank');
            }, 600);
        }
    }
};

document.querySelectorAll('.contact-item').forEach(item => {
    const handleClick = () => {
        const key = item.dataset.action;
        const act = actions[key];
        if (!act) return;

        item.style.transform = 'scale(0.96)';
        setTimeout(() => {
            item.style.transform = '';
        }, 150);

        showToast(act.icon, act.message);
        if (act.action) act.action();
    };

    item.addEventListener('click', handleClick);
    item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
        }
    });
});

slides.forEach((slide, i) => {
    if (i !== 0) {
        slide.style.opacity = '0';
        slide.style.pointerEvents = 'none';
    }
});
