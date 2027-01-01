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

    // 2. Click anywhere on Work Experience container to toggle (ignores text selection so you can still copy)
    const experienceRows = document.querySelectorAll('.row-card.expandable');
    experienceRows.forEach((row) => {
        const btn = row.querySelector('.chevron-btn');
        const toggle = () => {
            const isOpen = row.classList.toggle('open');
            if (btn) btn.setAttribute('aria-expanded', String(isOpen));
        };

        row.addEventListener('click', (e) => {
            if (e.target.closest('.chevron-btn')) {
                toggle();
                return;
            }
            if (window.getSelection && window.getSelection().toString().trim().length > 0) {
                return;
            }
            toggle();
        });
    });

    // Blog entry toggle (only header toggles so post text stays selectable)
    const blogEntries = document.querySelectorAll('.blog-entry.expandable');
    blogEntries.forEach((entry) => {
        const header = entry.querySelector('.blog-entry-header');
        if (!header) return;
        const toggle = () => {
            if (window.getSelection && window.getSelection().toString()) return;
            const isOpen = entry.classList.toggle('open');
            entry.setAttribute('aria-expanded', String(isOpen));
        };
        header.addEventListener('click', toggle);
        entry.addEventListener('keydown', (e) => {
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

    // 5. Mobile vertical bottom-right dock toggle
    const dockShell = document.getElementById('dockShell');
    const dockFab = document.getElementById('dockFab');

    if (dockShell && dockFab) {
        const setDockOpen = (open) => {
            dockShell.classList.toggle('open', open);
            dockFab.setAttribute('aria-expanded', String(open));
            dockFab.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        };

        dockFab.addEventListener('click', (e) => {
            e.stopPropagation();
            setDockOpen(!dockShell.classList.contains('open'));
        });

        document.addEventListener('click', (e) => {
            if (dockShell.classList.contains('open') && !dockShell.contains(e.target)) {
                setDockOpen(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && dockShell.classList.contains('open')) {
                setDockOpen(false);
            }
        });
    }
});
