// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    // Initialize all features
    initMusicControl();
    initCardFlips();
    initFloatingHearts();
    initSecretCardEffect();
    initParticles();
});

// Music Control
function initMusicControl() {
    const music = document.getElementById('bgMusic');
    const musicControl = document.getElementById('musicControl');

    // Toggle music on button click
    if (musicControl) {
        musicControl.addEventListener('click', function () {
            if (music.paused) {
                music.play();
                musicControl.classList.add('playing');
            } else {
                music.pause();
                musicControl.classList.remove('playing');
            }
        });
    }
}

// Card Flip Interactions
function initCardFlips() {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('click', function () {
            // Toggle flip
            this.classList.toggle('flipped');

            // If it's the secret card, trigger ring burst
            if (this.dataset.card === 'secret' && this.classList.contains('flipped')) {
                triggerRingBurst();
            }
        });
    });
}

// Floating Hearts Background Animation
function initFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const heartEmojis = ['💖', '💕', '💗', '💓', '💝', '❤️', '💘', '💞'];

    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';

        container.appendChild(heart);

        // Remove heart after animation completes
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }

    // Create initial hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(createHeart, i * 500);
    }

    // Continuously create hearts
    setInterval(createHeart, 800);
}

// Secret Card Heart Burst Effect
function initSecretCardEffect() {
    const secretCard = document.querySelector('.secret-card');

    // Add hover glow effect
    secretCard.addEventListener('mouseenter', function () {
        this.style.filter = 'brightness(1.2)';
    });

    secretCard.addEventListener('mouseleave', function () {
        this.style.filter = 'brightness(1)';
    });
}

function triggerRingBurst() {
    const burstContainer = document.createElement('div');
    burstContainer.style.position = 'fixed';
    burstContainer.style.top = '50%';
    burstContainer.style.left = '50%';
    burstContainer.style.transform = 'translate(-50%, -50%)';
    burstContainer.style.pointerEvents = 'none';
    burstContainer.style.zIndex = '10000';
    document.body.appendChild(burstContainer);

    const ringEmojis = ['💍', '💎', '💍', '💎', '💍', '✨', '💍', '💎', '💍', '✨'];

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const ring = document.createElement('div');
            ring.textContent = ringEmojis[Math.floor(Math.random() * ringEmojis.length)];
            ring.style.position = 'absolute';
            ring.style.fontSize = (Math.random() * 30 + 20) + 'px';
            ring.style.left = '0';
            ring.style.top = '0';

            const angle = (Math.PI * 2 * i) / 30;
            const velocity = Math.random() * 300 + 200;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;

            ring.style.animation = `burstOut 2s ease-out forwards`;
            ring.style.setProperty('--tx', tx + 'px');
            ring.style.setProperty('--ty', ty + 'px');

            burstContainer.appendChild(ring);

            setTimeout(() => ring.remove(), 2000);
        }, i * 30);
    }

    setTimeout(() => burstContainer.remove(), 3000);

    // Add burst animation to CSS dynamically
    if (!document.getElementById('burstAnimation')) {
        const style = document.createElement('style');
        style.id = 'burstAnimation';
        style.textContent = `
            @keyframes burstOut {
                0% {
                    opacity: 1;
                    transform: translate(0, 0) scale(0) rotate(0deg);
                }
                50% {
                    opacity: 1;
                }
                100% {
                    opacity: 0;
                    transform: translate(var(--tx), var(--ty)) scale(1.5) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Particle Effects Canvas
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 5 + 2;
            this.speedX = Math.random() * 3 - 1.5;
            this.speedY = Math.random() * 3 - 1.5;
            this.color = this.randomColor();
            this.life = 100;
        }

        randomColor() {
            const colors = [
                'rgba(255, 107, 157, 0.8)',
                'rgba(255, 192, 203, 0.8)',
                'rgba(255, 215, 0, 0.8)',
                'rgba(255, 105, 180, 0.8)',
                'rgba(255, 20, 147, 0.8)'
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.life -= 1;
            this.size *= 0.98;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function createParticles(x, y, count = 15) {
        for (let i = 0; i < count; i++) {
            particles.push(new Particle(x, y));
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle, index) => {
            particle.update();
            particle.draw();

            if (particle.life <= 0 || particle.size <= 0.1) {
                particles.splice(index, 1);
            }
        });

        requestAnimationFrame(animateParticles);
    }

    animateParticles();

    // Create particles on click
    document.addEventListener('click', function (e) {
        createParticles(e.clientX, e.clientY);
    });

    // Handle window resize
    window.addEventListener('resize', function () {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Add sparkle effect to secret card periodically
setInterval(() => {
    const secretCard = document.querySelector('.secret-card');
    if (secretCard && !secretCard.classList.contains('flipped')) {
        secretCard.style.animation = 'none';
        setTimeout(() => {
            secretCard.style.animation = '';
        }, 10);
    }
}, 5000);
