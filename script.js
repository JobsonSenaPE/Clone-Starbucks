

// Clean, production-ready script: removed stray debug variables/logs

// element reference for the large cup image
const imagemCopoEl = document.querySelector('.imagem-copo');
const circulo = document.querySelector('.circulo');

// utility used by thumbnails: update both main image and cirulo color
function applyThumbSelection(imgSrc, color) {
    if (imagemCopoEl && imgSrc) imagemCopoEl.src = imgSrc;
    if (circulo && color) circulo.style.backgroundColor = color;
}

// wire up thumbnail interactions (click + keyboard) using data attributes
function initThumbnails() {
    const thumbs = Array.from(document.querySelectorAll('.botao-menu'));
    if (!thumbs.length) return;

    thumbs.forEach(thumb => {
        // make interactive and accessible
        thumb.tabIndex = 0;

        const img = thumb.dataset.img;
        const color = thumb.dataset.color || null;

        // click handler
        thumb.addEventListener('click', () => {
            applyThumbSelection(img, color);
            thumbs.forEach(t => t.classList.remove('selected'));
            thumb.classList.add('selected');
        });

        // keyboard activation (Enter / Space)
        thumb.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                thumb.click();
            }
        });
    });

    // set initial selected state if one matches the current main image
    const mainSrc = imagemCopoEl ? imagemCopoEl.getAttribute('src') : null;
    const match = thumbs.find(t => t.dataset.img === mainSrc);
    if (match) match.classList.add('selected');
}

// Initialize thumbnails when DOM is fully loaded (page loads script at end of body)
initThumbnails();
