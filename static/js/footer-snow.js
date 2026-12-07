/* ======================================================= */
/* EFEITO DE NEVE SAZONAL NO RODAPÉ (15/11 A 02/01)        */
/* + EASTER EGG SECRETO "natal" (IGUAL AO "dalzam")        */
/* ======================================================= */
(function () {
    function isChristmasSeason(date = new Date()) {
        const month = date.getMonth() + 1; // 1 a 12
        const day = date.getDate();        // 1 a 31
        return (month === 11 && day >= 15) || (month === 12) || (month === 1 && day <= 2);
    }

    // Cria uma engine de neve reutilizável para um container (rodapé ou tela cheia)
    function createSnowEngine(container, options = {}) {
        const {
            canvasClass = 'footer-snow-canvas',
            densityDivisor = 16,
            minFlakes = 28,
            maxFlakes = 95,
            fullScreen = false
        } = options;

        if (!container || container.querySelector(`.${canvasClass}`)) return null;

        const canvas = document.createElement('canvas');
        canvas.className = canvasClass;
        canvas.setAttribute('aria-hidden', 'true');
        if (fullScreen) {
            document.body.appendChild(canvas);
        } else {
            container.insertBefore(canvas, container.firstChild);
        }

        const ctx = canvas.getContext('2d');
        if (!ctx) return null;

        let width = 0;
        let height = 0;
        let flakes = [];
        let animId = null;
        let isVisible = true;
        let destroyed = false;

        function createFlake(randomY) {
            const depth = Math.random(); // 0 = fundo, 1 = frente
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : -8 - Math.random() * 24,
                radius: (fullScreen ? 1.1 : 0.9) + depth * (fullScreen ? 2.6 : 2.0),
                speedY: (fullScreen ? 0.45 : 0.3) + depth * (fullScreen ? 1.15 : 0.85),
                driftAmp: 0.2 + Math.random() * 0.55,
                driftFreq: 0.008 + Math.random() * 0.015,
                phase: Math.random() * Math.PI * 2,
                opacity: 0.25 + depth * 0.65,
                tint: depth > 0.65 ? '224, 242, 254' : '255, 255, 255'
            };
        }

        function resize() {
            if (destroyed) return;
            if (fullScreen) {
                width = Math.max(1, window.innerWidth);
                height = Math.max(1, window.innerHeight);
            } else {
                const rect = container.getBoundingClientRect();
                width = Math.max(1, Math.floor(rect.width));
                height = Math.max(1, Math.floor(rect.height));
            }

            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const targetCount = Math.max(minFlakes, Math.min(maxFlakes, Math.floor(width / densityDivisor)));
            if (flakes.length < targetCount) {
                while (flakes.length < targetCount) {
                    flakes.push(createFlake(true));
                }
            } else if (flakes.length > targetCount) {
                flakes.length = targetCount;
            }
        }

        function draw() {
            if (destroyed || !isVisible || document.hidden) {
                animId = null;
                return;
            }

            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < flakes.length; i++) {
                const f = flakes[i];
                f.phase += f.driftFreq;
                f.y += f.speedY;
                f.x += Math.sin(f.phase) * f.driftAmp;

                if (f.x > width + 6) f.x = -6;
                else if (f.x < -6) f.x = width + 6;

                if (f.y > height + 8) {
                    flakes[i] = createFlake(false);
                    continue;
                }

                let alpha = f.opacity;
                if (!fullScreen && height - f.y < 28) {
                    alpha *= Math.max(0, (height - f.y) / 28);
                }

                ctx.beginPath();
                ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${f.tint}, ${alpha.toFixed(3)})`;
                ctx.fill();
            }

            animId = requestAnimationFrame(draw);
        }

        function start() {
            if (!destroyed && !animId && isVisible && !document.hidden) {
                animId = requestAnimationFrame(draw);
            }
        }

        resize();
        start();

        let ro = null;
        if (!fullScreen && typeof ResizeObserver !== 'undefined') {
            ro = new ResizeObserver(resize);
            ro.observe(container);
        } else {
            window.addEventListener('resize', resize);
        }

        let io = null;
        if (!fullScreen && typeof IntersectionObserver !== 'undefined') {
            io = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    isVisible = entry.isIntersecting;
                    if (isVisible) start();
                });
            }, { threshold: 0.01 });
            io.observe(container);
        }

        const onVisChange = () => {
            if (!document.hidden) start();
        };
        document.addEventListener('visibilitychange', onVisChange);

        return {
            destroy() {
                destroyed = true;
                if (animId) cancelAnimationFrame(animId);
                if (ro) ro.disconnect();
                if (io) io.disconnect();
                window.removeEventListener('resize', resize);
                document.removeEventListener('visibilitychange', onVisChange);
                if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
            }
        };
    }

    const footerEngines = [];
    let christmasFullEngine = null;
    let christmasLightsEl = null;
    let christmasActive = false;

    function enableFooterSnow() {
        const footers = document.querySelectorAll('.avatar-footer');
        footers.forEach((footer) => {
            if (!footer.querySelector('.footer-snow-canvas')) {
                const eng = createSnowEngine(footer, {
                    canvasClass: 'footer-snow-canvas',
                    densityDivisor: 16,
                    minFlakes: 28,
                    maxFlakes: 95,
                    fullScreen: false
                });
                if (eng) footerEngines.push(eng);
            }
        });
    }

    function showChristmasToast(activated) {
        const existing = document.querySelector('.christmas-toast');
        if (existing) existing.remove();

        const lang = localStorage.getItem('preferredLanguage') || 'pt';
        const msg = activated
            ? (lang === 'en' ? '🎄 Christmas Mode Activated! Happy Holidays!' : '🎄 Modo Natal Ativado! Boas Festas!')
            : (lang === 'en' ? '❄️ Christmas Mode Deactivated' : '❄️ Modo Natal Desativado');

        const toast = document.createElement('div');
        toast.className = 'christmas-toast';
        toast.textContent = msg;
        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 20);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3800);
    }

    function createChristmasLights() {
        if (christmasLightsEl) return;
        const bar = document.createElement('div');
        bar.className = 'christmas-lights';
        bar.setAttribute('aria-hidden', 'true');
        const bulbCount = Math.max(14, Math.min(36, Math.floor(window.innerWidth / 48)));
        const colors = ['#ff4d6d', '#39ff14', '#38bdf8', '#fbbf24', '#c084fc'];
        for (let i = 0; i < bulbCount; i++) {
            const bulb = document.createElement('span');
            bulb.className = 'christmas-bulb';
            const color = colors[i % colors.length];
            bulb.style.setProperty('--bulb-color', color);
            bulb.style.animationDelay = `${(i % 5) * 0.35}s`;
            bar.appendChild(bulb);
        }
        document.body.appendChild(bar);
        christmasLightsEl = bar;
    }

    function toggleChristmasEasterEgg() {
        christmasActive = !christmasActive;

        if (christmasActive) {
            enableFooterSnow();
            createChristmasLights();
            christmasFullEngine = createSnowEngine(document.body, {
                canvasClass: 'christmas-snow-canvas',
                densityDivisor: 14,
                minFlakes: 45,
                maxFlakes: 130,
                fullScreen: true
            });
            showChristmasToast(true);
        } else {
            if (christmasFullEngine) {
                christmasFullEngine.destroy();
                christmasFullEngine = null;
            }
            if (christmasLightsEl) {
                christmasLightsEl.remove();
                christmasLightsEl = null;
            }
            // Se estiver fora da janela sazonal (15/11 a 02/01), desliga também a neve do rodapé
            if (!isChristmasSeason()) {
                while (footerEngines.length) {
                    const eng = footerEngines.pop();
                    eng.destroy();
                }
            }
            showChristmasToast(false);
        }
    }

    // Easter Egg secreto: digitar "natal" em qualquer lugar da página (igual ao "dalzam")
    const natalSecret = 'natal';
    let natalSequence = '';

    document.addEventListener('keydown', (e) => {
        const active = document.activeElement;
        if (
            active &&
            (active.id === 'terminal-input' ||
                active.tagName === 'INPUT' ||
                active.tagName === 'TEXTAREA' ||
                active.isContentEditable)
        ) {
            return;
        }
        if (!e.key || e.key.length !== 1) return;

        natalSequence += e.key.toLowerCase();
        if (natalSequence.length > natalSecret.length) {
            natalSequence = natalSequence.slice(-natalSecret.length);
        }
        if (natalSequence === natalSecret) {
            natalSequence = '';
            toggleChristmasEasterEgg();
        }
    });

    function boot() {
        // Ativação automática no rodapé entre 15/11 e 02/01
        if (isChristmasSeason()) {
            enableFooterSnow();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
