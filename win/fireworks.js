


const fireworksCanvas = document.getElementById('fireworks-canvas');
const fwCtx = fireworksCanvas.getContext('2d');
let particles = [];
let animationId = null;


function resizeFireworksCanvas() {
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
}


class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = {
            x: (Math.random() - 0.5) * 12,
            y: (Math.random() - 0.5) * 12
        };
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.008;
        this.size = Math.random() * 5 + 3;
    }

    draw() {
        fwCtx.save();
        fwCtx.globalAlpha = this.alpha;
        
        
        fwCtx.shadowBlur = 15;
        fwCtx.shadowColor = this.color;
        
        fwCtx.fillStyle = this.color;
        fwCtx.beginPath();
        fwCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        fwCtx.fill();
        fwCtx.restore();
    }

    update() {
        this.velocity.y += 0.08;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= this.decay;
    }
}


function createFirework(x, y) {
    const colors = [
        '#ff0000', '#00ff00', '#0000ff', '#ffff00', 
        '#ff00ff', '#00ffff', '#ffa500', '#ff1493',
        '#00ff7f', '#ff4500', '#9400d3', '#ffd700',
        '#ff69b4', '#00bfff', '#adff2f', '#ff6347'
    ];
    const particleCount = 150; 
    
    for (let i = 0; i < particleCount; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        particles.push(new Particle(x, y, color));
    }
}

function animateFireworks() {
    
    fwCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    particles = particles.filter(particle => particle.alpha > 0);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    if (particles.length > 0) {
        animationId = requestAnimationFrame(animateFireworks);
    } else {
        animationId = null;
    }
}


function startFireworks() {
    fireworksCanvas.style.display = 'block';
    resizeFireworksCanvas();
    
    const fireworkInterval = setInterval(() => {
        
        const fireworksCount = Math.floor(Math.random() * 2) + 2;
        
        for (let i = 0; i < fireworksCount; i++) {
            const x = Math.random() * fireworksCanvas.width;
            const y = Math.random() * fireworksCanvas.height * 0.6;
            createFirework(x, y);
        }
        
        if (!animationId) {
            animateFireworks();
        }
    }, 200); 

    
    setTimeout(() => {
        clearInterval(fireworkInterval);
        setTimeout(() => {
            fireworksCanvas.style.display = 'none';
            particles = [];
        }, 4000);
    }, 8000);
}


window.addEventListener('resize', resizeFireworksCanvas);


const modalElement = document.getElementById('modal');
if (modalElement) {
    modalElement.addEventListener('shown.bs.modal', function () {
        
        setTimeout(() => {
            startFireworks();
        }, 500);
    });
}