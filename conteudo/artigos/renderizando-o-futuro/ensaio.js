const progressBar = document.querySelector('#reading-progress-bar');
const chapters = [...document.querySelectorAll('.essay-chapter')];
const chapterLinks = [...document.querySelectorAll('.essay-toc a')];

function updateReadingProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? Math.min(100, Math.max(0, window.scrollY / scrollable * 100)) : 0;
    if (progressBar) progressBar.style.width = `${amount}%`;
}

updateReadingProgress();
window.addEventListener('scroll', updateReadingProgress, { passive: true });
window.addEventListener('resize', updateReadingProgress);

if ('IntersectionObserver' in window && chapters.length) {
    const observer = new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (!visible.length) return;
        const id = visible[0].target.id;
        for (const link of chapterLinks) {
            const active = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        }
    }, { rootMargin: '-12% 0px -66% 0px', threshold: 0 });
    chapters.forEach(chapter => observer.observe(chapter));
}
