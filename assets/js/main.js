const episodes = [
  {
    number: "47",
    title: "De Taco Truck a Imperio",
    guest: "Maria Rodriguez",
    description:
      "Cómo un solo puesto de tacos se convirtió en una cadena de restaurantes de $2M",
    duration: "42 min",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=800&fit=crop",
  },
  {
    number: "46",
    title: "La Rebelión del Café",
    guest: "James Park",
    description: "Revolucionando la industria con abastecimiento sustentable",
    duration: "38 min",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=800&fit=crop",
  },
  {
    number: "45",
    title: "Construyendo Comunidad",
    guest: "Aisha Thompson",
    description: "Cómo una librería se convirtió en el corazón del centro",
    duration: "51 min",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=800&fit=crop",
  },
];

const testimonials = [
  {
    quote:
      "Este podcast cambió mi forma de pensar sobre el emprendimiento. Crudo, honesto e increíblemente inspirador.",
    author: "Sarah Mitchell",
    role: "Fundadora de Startup",
  },
  {
    quote:
      "Finalmente, un programa que celebra las historias reales detrás de los negocios locales. Escucha absolutamente esencial.",
    author: "David Chen",
    role: "Dueño de Negocio",
  },
  {
    quote:
      "Cada episodio se siente como sentarse con un amigo que comparte su viaje. Genuino y poderoso.",
    author: "Lisa Garcia",
    role: "Directora de Marketing",
  },
];

const platforms = [
  { name: "Spotify", iconClass: "fa-brands fa-spotify" },
  { name: "Apple Podcasts", iconClass: "fa-brands fa-apple" },
  { name: "YouTube", iconClass: "fa-brands fa-youtube" },
  { name: "Google Podcasts", iconClass: "fa-solid fa-podcast" },
  { name: "Amazon Music", iconClass: "fa-brands fa-amazon" },
  { name: "Feed RSS", iconClass: "fa-solid fa-rss" },
];

const iconClasses = {
  play: "fa-solid fa-play",
  playSmall: "fa-solid fa-play",
  mic2: "fa-solid fa-microphone-lines",
  users: "fa-solid fa-user-group",
  trendingUp: "fa-solid fa-chart-line",
  calendar: "fa-regular fa-calendar-days",
  download: "fa-solid fa-download",
};

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".nav");
  const playBtn = document.querySelector(".play-btn");
  const micIcon = document.querySelector(".mic-icon");

  const onScroll = () => {
    if (window.scrollY > 50) {
      nav?.classList.add("scrolled");
    } else {
      nav?.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", onScroll);
  onScroll();

  if (playBtn) {
    playBtn.innerHTML = `<i class="${iconClasses.play}"></i>`;
  }

  playBtn?.addEventListener("click", () => {
    const isPlaying = playBtn.getAttribute("data-playing") === "true";
    playBtn.setAttribute("data-playing", (!isPlaying).toString());
    playBtn.innerHTML = `<i class="${iconClasses.play}"></i>`;
  });

  document.querySelectorAll("[data-icon]").forEach((el) => {
    const icon = el.getAttribute("data-icon");
    if (icon && iconClasses[icon]) {
      el.innerHTML = `<i class="${iconClasses[icon]}"></i>`;
    }
  });

  const episodesGrid = document.querySelector(".episodes-grid");
  if (episodesGrid) {
    episodesGrid.innerHTML = episodes
      .map(
        (episode) => `
      <article class="episode-card">
        <div class="episode-image-wrapper">
          <div class="episode-number">#${episode.number}</div>
          <img src="${episode.image}" alt="${episode.title}" class="episode-image" loading="lazy" />
        </div>
        <div class="episode-content">
          <div class="episode-guest">${episode.guest}</div>
          <h3 class="episode-title">${episode.title}</h3>
          <p class="episode-description">${episode.description}</p>
          <div class="episode-meta">
            <div class="play-episode" aria-label="Reproducir ${episode.title}"><i class="${iconClasses.playSmall}"></i> Reproducir Episodio</div>
            <span>${episode.duration}</span>
          </div>
        </div>
      </article>
    `,
      )
      .join("");
  }

  const testimonialsGrid = document.querySelector(".testimonials-grid");
  if (testimonialsGrid) {
    testimonialsGrid.innerHTML = testimonials
      .map(
        (testimonial) => `
      <div class="testimonial-card">
        <div class="quote-mark">"</div>
        <p class="testimonial-quote">${testimonial.quote}</p>
        <div class="testimonial-author">${testimonial.author}</div>
        <div class="testimonial-role">${testimonial.role}</div>
      </div>
    `,
      )
      .join("");
  }

  const platformsGrid = document.querySelector(".platforms-grid");
  if (platformsGrid) {
    platformsGrid.innerHTML = platforms
      .map(
        (platform) => `
      <div class="platform-card">
        <div class="platform-icon">${platform.iconClass ? `<i class="${platform.iconClass}" aria-hidden="true"></i>` : ""}</div>
        <div class="platform-name">${platform.name}</div>
      </div>
    `,
      )
      .join("");
  }

  if (micIcon) micIcon.innerHTML = `<i class="${iconClasses.mic2}"></i>`;

  const motionApi = window.Motion || window.motion;
  if (motionApi) {
    const { animate, inView } = motionApi;
    animate(
      ".hero-text",
      { opacity: [0, 1], y: [40, 0] },
      { duration: 0.8, easing: "ease-out" },
    );
    animate(
      ".hero-image",
      { opacity: [0, 1], y: [40, 0] },
      { duration: 0.8, delay: 0.2, easing: "ease-out" },
    );

    inView(".stat", ({ target }) => {
      animate(
        target,
        { opacity: [0, 1], y: [24, 0] },
        { duration: 0.5, easing: "ease-out" },
      );
    });

    inView(".episode-card", ({ target }) => {
      animate(
        target,
        { opacity: [0, 1], y: [24, 0] },
        { duration: 0.5, easing: "ease-out" },
      );
    });

    inView(".testimonial-card", ({ target }) => {
      animate(
        target,
        { opacity: [0, 1], y: [24, 0] },
        { duration: 0.5, easing: "ease-out" },
      );
    });
  }
});
