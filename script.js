document.addEventListener('DOMContentLoaded', () => {
    // 0. Top scroll progress bar
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        const updateScrollProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
            scrollProgress.style.transform = `scaleX(${progress})`;
        };

        updateScrollProgress();
        window.addEventListener('scroll', updateScrollProgress, { passive: true });
        window.addEventListener('resize', updateScrollProgress, { passive: true });
    }

    // 1. Blur-fade scroll reveal
    const blurElements = document.querySelectorAll('.blur-fade');
    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08 }
    );

    blurElements.forEach((el, index) => {
        el.style.transitionDelay = `${Math.min(index * 45, 220)}ms`;
        observer.observe(el);
    });

    // 2. Expandable rows (Work Experience & Blog entries)
    const expandableRows = document.querySelectorAll('.expandable');
    expandableRows.forEach((row) => {
        const toggle = () => {
            const isOpen = row.classList.toggle('open');
            row.setAttribute('aria-expanded', String(isOpen));
        };

        row.addEventListener('click', toggle);
        row.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle();
            }
        });
    });

    // 3. Profile photo lightbox modal
    const avatarTrigger = document.getElementById('avatarTrigger');
    const photoModal = document.getElementById('photoModal');
    const photoModalClose = document.getElementById('photoModalClose');

    if (avatarTrigger && photoModal) {
        const openModal = () => {
            photoModal.classList.add('open');
            photoModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        const closeModal = () => {
            photoModal.classList.remove('open');
            photoModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        avatarTrigger.addEventListener('click', openModal);
        if (photoModalClose) {
            photoModalClose.addEventListener('click', closeModal);
        }
        photoModal.addEventListener('click', (e) => {
            if (e.target === photoModal) {
                closeModal();
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && photoModal.classList.contains('open')) {
                closeModal();
            }
        });
    }

    // 4. Light / Dark theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }
});
