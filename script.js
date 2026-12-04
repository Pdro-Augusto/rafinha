const gif = document.querySelector(".gif-background");
const introContent = document.querySelector(".intro-content");
const intro = document.querySelector(".intro");

function continuarNoCelular() {
    document.querySelector(".mobile-warning").style.display = "none";
}

window.addEventListener("scroll", () => {

    const scroll = window.scrollY;
    const maxScroll = intro.offsetHeight;

    let progress = scroll / maxScroll;
    progress = Math.max(0, Math.min(1, progress));

    // GIF aparece conforme você rola
    gif.style.opacity = progress;

    // GIF se move e diminui um pouquinho
    gif.style.transform = `
        translateY(${scroll * 0.3}px)
        scale(${1.05 - progress * 0.05})
    `;

    // Texto desaparece
    introContent.style.opacity = 1 - progress;

    introContent.style.transform =
        `translateY(${-progress * 40}px)`;
});