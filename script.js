document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Age Calculation
    const dob = new Date('1982-02-25');
    const updateAge = () => {
        const now = new Date();
        let age = now.getFullYear() - dob.getFullYear();
        const m = now.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) {
            age--;
        }
        document.getElementById('realAge').innerText = `${age} years old`;
    };
    updateAge();

    // 2. Audio Control
    const audio = document.getElementById('bgMusic');
    const audioToggle = document.getElementById('audioToggle');
    let isPlaying = false;

    audioToggle.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            audioToggle.querySelector('.music-icon').innerText = '🔇';
        } else {
            audio.play().catch(e => console.log('Audio autoplay prevented'));
            audioToggle.querySelector('.music-icon').innerText = '🎵';
        }
        isPlaying = !isPlaying;
    });

    // 3. Typewriter Effect
    const letterText = `Mumma,\n\nFrom holding my tiny hands to holding my biggest dreams,\nyou have always been my home.\n\nNo matter how old I grow,\nI’ll always be your little child.`;
    const typewriterElement = document.getElementById('typewriter');
    let charIndex = 0;

    const typeWriter = () => {
        if (charIndex < letterText.length) {
            const char = letterText.charAt(charIndex);
            typewriterElement.innerHTML += char === '\n' ? '<br>' : char;
            charIndex++;
            setTimeout(typeWriter, 50);
        }
    };

    // Trigger typewriter on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.id === 'love-letter') {
                if (charIndex === 0) typeWriter();
            }
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 4. Heart Particles Background
    const canvas = document.getElementById('heartCanvas');
    const ctx = canvas.getContext('2d');
    let hearts = [];

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Heart {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 100;
            this.size = Math.random() * 15 + 5;
            this.speed = Math.random() * 2 + 1;
            this.opacity = Math.random() * 0.5 + 0.5;
            this.swing = Math.random() * 2;
        }
        update() {
            this.y -= this.speed;
            this.x += Math.sin(this.y / 50) * this.swing;
            if (this.y < -50) this.reset();
        }
        draw() {
            ctx.fillStyle = `rgba(255, 128, 171, ${this.opacity})`;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            // Draw heart shape
            ctx.bezierCurveTo(this.x, this.y - 3, this.x - 5, this.y - 15, this.x - 25, this.y - 15);
            ctx.bezierCurveTo(this.x - 55, this.y - 15, this.x - 55, this.y + 22.5, this.x - 55, this.y + 22.5);
            ctx.bezierCurveTo(this.x - 55, this.y + 40, this.x - 35, this.y + 62, this.x, this.y + 80);
            ctx.bezierCurveTo(this.x + 35, this.y + 62, this.x + 55, this.y + 40, this.x + 55, this.y + 22.5);
            ctx.bezierCurveTo(this.x + 55, this.y + 22.5, this.x + 55, this.y - 15, this.x + 25, this.y - 15);
            ctx.bezierCurveTo(this.x + 10, this.y - 15, this.x, this.y - 3, this.x, this.y);
            ctx.fill();
        }
    }

    // Initialize hearts
    for (let i = 0; i < 20; i++) {
        hearts.push(new Heart());
    }

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        hearts.forEach(h => {
            h.update();
            // Scaling the draw to keep it small
            ctx.save();
            ctx.translate(h.x, h.y);
            ctx.scale(h.size / 50, h.size / 50);
            ctx.translate(-h.x, -h.y);
            h.draw();
            ctx.restore();
        });
        requestAnimationFrame(animate);
    };
    animate();

    // 5. Hug Button Surprise
    const hugBtn = document.getElementById('hugBtn');
    hugBtn.addEventListener('click', () => {
        // Confetti
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FF80AB', '#FFD1DC', '#E6E6FA', '#F5D76E']
        });

        // Popup Message
        const message = document.createElement('div');
        message.className = 'popup-msg';
        message.innerHTML = 'I love you more than words can say, Mumma 💕';
        document.body.appendChild(message);

        // Simple styling for popup
        Object.assign(message.style, {
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) scale(0)',
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '20px',
            boxShadow: '0 10px 50px rgba(0,0,0,0.2)',
            zIndex: '2000',
            fontSize: '1.5rem',
            textAlign: 'center',
            transition: 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        });

        setTimeout(() => {
            message.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 10);

        // Click outside to close message
        const closeMsg = () => {
            message.style.transform = 'translate(-50%, -50%) scale(0)';
            setTimeout(() => message.remove(), 500);
            window.removeEventListener('click', closeMsg);
        };
        setTimeout(() => {
            window.addEventListener('click', closeMsg);
        }, 100);
    });

    // 6. Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeBtn = document.querySelector('.close');

    document.querySelectorAll('.polaroid img').forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'block';
            lightboxImg.src = img.src;
        });
    });

    closeBtn.onclick = () => {
        lightbox.style.display = 'none';
    };

    lightbox.onclick = (e) => {
        if (e.target === lightbox) lightbox.style.display = 'none';
    };
});
