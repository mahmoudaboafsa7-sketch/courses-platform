document.querySelectorAll(".play-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();

    const card = btn.closest(".video-card");
    const videoId = card.getAttribute("data-video");

    card.innerHTML = `
      <iframe 
        src="https://www.youtube.com/embed/${videoId}?autoplay=1"
        frameborder="0"
        allowfullscreen>
      </iframe>
    `;
  });
});