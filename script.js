const data = window.BIRTHDAY_DATA;

document.querySelectorAll("[data-name]").forEach((el) => {
  el.textContent = data.name;
});

document.querySelectorAll("[data-age]").forEach((el) => {
  el.textContent = data.age;
});

document.querySelectorAll("[data-hero-note]").forEach((el) => {
  el.textContent = data.heroNote;
});

const currentPage = document.body.dataset.page;
document.querySelectorAll(".desktop-nav a").forEach((link) => {
  link.classList.toggle("active", link.dataset.page === currentPage);
});

function showToast(message) {
  document.querySelector(".toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

function launchConfetti(amount = 90) {
  const colors = ["#df7d6e", "#8775c4", "#e0b15c", "#79c2b3", "#e892b1"];
  for (let i = 0; i < amount; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--duration", `${2.6 + Math.random() * 2.7}s`);
    piece.style.setProperty("--drift", `${-110 + Math.random() * 220}px`);
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    if (Math.random() < 0.4) {
      piece.style.borderRadius = "50%";
      piece.style.width = "11px";
      piece.style.height = "11px";
    }
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 6000);
  }
}

document.querySelectorAll("[data-confetti]").forEach((button) => {
  button.addEventListener("click", () => launchConfetti(120));
});

// Gift reveal
const giftButton = document.querySelector("[data-gift-button]");
const giftPopover = document.querySelector("[data-gift-popover]");
let giftTimer;
if (giftButton && giftPopover) {
  giftButton.addEventListener("click", () => {
    clearTimeout(giftTimer);
    giftPopover.classList.remove("show");
    void giftPopover.offsetWidth;
    giftPopover.classList.add("show");
    giftPopover.setAttribute("aria-hidden", "false");
    launchConfetti(90);
    giftTimer = setTimeout(() => {
      giftPopover.classList.remove("show");
      giftPopover.setAttribute("aria-hidden", "true");
    }, 2200);
  });
}

// Birthday video
const birthdayVideo = document.querySelector("#birthday-video");
const videoPlayButton = document.querySelector("[data-video-play]");
if (birthdayVideo && videoPlayButton) {
  videoPlayButton.addEventListener("click", () => {
    birthdayVideo.play();
  });
  birthdayVideo.addEventListener("play", () => {
    videoPlayButton.classList.add("hidden");
  });
  birthdayVideo.addEventListener("ended", () => {
    videoPlayButton.classList.remove("hidden");
  });
}

// Gallery
const gallery = document.querySelector("[data-gallery]");
if (gallery) {
  data.gallery.forEach((photo, index) => {
    const card = document.createElement("figure");
    card.className = `photo-card ${index % 3 === 2 ? "tall" : ""}`;
    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
      <div class="photo-placeholder" aria-hidden="true">
        <span class="placeholder-number">${String(index + 1).padStart(2, "0")}</span>
        <small>Add photo later</small>
      </div>
      <figcaption>${photo.caption}</figcaption>
    `;
    const img = card.querySelector("img");
    img.addEventListener("error", () => card.classList.add("is-missing"));
    card.addEventListener("click", () => {
      if (card.classList.contains("is-missing")) {
        showToast(`Add this photo as ${photo.src}`);
        return;
      }
      const lightbox = document.querySelector(".lightbox");
      lightbox.querySelector("img").src = photo.src;
      lightbox.querySelector("img").alt = photo.caption;
      lightbox.classList.add("open");
    });
    gallery.appendChild(card);
  });
}

const lightbox = document.querySelector(".lightbox");
if (lightbox) {
  const closeLightbox = () => lightbox.classList.remove("open");
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

// Reasons
const reasonsGrid = document.querySelector("[data-reasons]");
if (reasonsGrid) {
  data.reasons.forEach((reason, index) => {
    const card = document.createElement("button");
    card.className = "reason-card";
    card.setAttribute("aria-label", `Reveal reason ${index + 1}`);
    card.innerHTML = `
      <span class="reason-inner">
        <span class="reason-front">
          <strong>${String(index + 1).padStart(2, "0")}</strong>
          <small>Tap to reveal</small>
        </span>
        <span class="reason-back">${reason}</span>
      </span>
    `;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    reasonsGrid.appendChild(card);
  });
}

// Music
const musicPlayer = document.querySelector("[data-music-player]");
if (musicPlayer) {
  let activeSong = 0;
  const cover = musicPlayer.querySelector("[data-music-cover]");
  const title = musicPlayer.querySelector("[data-track-title]");
  const artist = musicPlayer.querySelector("[data-track-artist]");
  const counter = musicPlayer.querySelector("[data-track-counter]");
  const audio = musicPlayer.querySelector("[data-music-audio]");
  const playButton = musicPlayer.querySelector("[data-track-play]");
  const progress = musicPlayer.querySelector("[data-music-progress]");
  const knob = musicPlayer.querySelector("[data-progress-knob]");

  function renderSong() {
    const song = data.songs[activeSong];
    title.textContent = song.title;
    artist.textContent = song.artist;
    counter.textContent = `${activeSong + 1} / ${data.songs.length}`;
    cover.alt = song.cover ? `${song.title} cover art` : "";
    cover.src = song.cover || "";
    cover.classList.toggle("has-cover", Boolean(song.cover));
    if (song.audioUrl) {
      audio.src = song.audioUrl;
    } else {
      audio.removeAttribute("src");
      audio.load();
    }
    playButton.textContent = "▶";
    progress.style.width = "0%";
    knob.style.left = "0%";
  }

  function changeSong(direction) {
    audio.pause();
    activeSong = (activeSong + direction + data.songs.length) % data.songs.length;
    renderSong();
  }

  musicPlayer.querySelector("[data-track-prev]").addEventListener("click", () => changeSong(-1));
  musicPlayer.querySelector("[data-track-next]").addEventListener("click", () => changeSong(1));
  playButton.addEventListener("click", () => {
    const song = data.songs[activeSong];
    if (song.audioUrl) {
      if (audio.paused) audio.play();
      else audio.pause();
    } else if (song.url) {
      window.open(song.url, "_blank", "noopener,noreferrer");
    } else {
      showToast("Send this song’s link and I’ll connect it here ♫");
    }
  });
  audio.addEventListener("play", () => {
    playButton.textContent = "❚❚";
  });
  audio.addEventListener("pause", () => {
    playButton.textContent = "▶";
  });
  audio.addEventListener("timeupdate", () => {
    const percent = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    progress.style.width = `${percent}%`;
    knob.style.left = `${percent}%`;
  });
  audio.addEventListener("ended", () => changeSong(1));

  renderSong();
}

// Letters
const lettersGrid = document.querySelector("[data-letters]");
const letterSheet = document.querySelector(".letter-sheet");
if (lettersGrid && letterSheet) {
  data.letters.forEach((letter) => {
    const card = document.createElement("button");
    card.className = "letter-card";
    card.innerHTML = `
      <span class="envelope-icon">✉</span>
      <h2>${letter.title}</h2>
      <p>${letter.subtitle}</p>
    `;
    card.addEventListener("click", () => {
      letterSheet.querySelector("h2").textContent = letter.title;
      letterSheet.querySelector("[data-letter-body]").textContent = letter.body;
      letterSheet.classList.add("open");
    });
    lettersGrid.appendChild(card);
  });

  const closeLetter = () => letterSheet.classList.remove("open");
  letterSheet.querySelector(".letter-close").addEventListener("click", closeLetter);
  letterSheet.addEventListener("click", (event) => {
    if (event.target === letterSheet) closeLetter();
  });
}

// Quiz
const quizCard = document.querySelector("[data-quiz]");
if (quizCard) {
  let questionIndex = 0;
  let score = 0;
  const questionEl = quizCard.querySelector("[data-quiz-question]");
  const optionsEl = quizCard.querySelector("[data-quiz-options]");
  const progressEl = quizCard.querySelector("[data-quiz-progress]");
  const scoreEl = document.querySelector("[data-score]");
  const scoreLabel = document.querySelector("[data-score-label]");

  function renderQuestion() {
    const question = data.quiz[questionIndex];
    progressEl.style.width = `${(questionIndex / data.quiz.length) * 100}%`;
    questionEl.textContent = question.question;
    optionsEl.innerHTML = "";

    question.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.textContent = option;
      button.addEventListener("click", () => chooseAnswer(button, optionIndex));
      optionsEl.appendChild(button);
    });
  }

  function chooseAnswer(button, selectedIndex) {
    const question = data.quiz[questionIndex];
    const buttons = [...optionsEl.children];
    buttons.forEach((item) => {
      item.disabled = true;
    });

    if (question.alwaysWrong) {
      button.classList.add("wrong");
      const manufacturedAnswer = (selectedIndex + 1) % question.options.length;
      buttons[manufacturedAnswer].classList.add("correct");
    } else if (selectedIndex === question.answer) {
      score += 1;
      button.classList.add("correct");
    } else {
      button.classList.add("wrong");
      buttons[question.answer].classList.add("correct");
    }
    scoreEl.textContent = score;

    setTimeout(() => {
      questionIndex += 1;
      if (questionIndex < data.quiz.length) {
        renderQuestion();
      } else {
        finishQuiz();
      }
    }, 1050);
  }

  function finishQuiz() {
    progressEl.style.width = "100%";
    questionEl.textContent = "Results are in… with one tiny correction.";
    optionsEl.innerHTML = `
      <a class="button" href="gallery.html">Open the gallery →</a>
      <button class="button secondary" type="button" data-restart>Play again</button>
    `;
    scoreEl.innerHTML = `
      <span class="score-old">${score}/${data.quiz.length}</span>
      <span class="score-perfect">3/3</span>
    `;
    scoreLabel.textContent = "Because obviously my bandi can never be wrong.";
    scoreLabel.classList.add("score-reason");
    launchConfetti(70);
    optionsEl.querySelector("[data-restart]").addEventListener("click", () => {
      questionIndex = 0;
      score = 0;
      scoreEl.textContent = "0";
      scoreLabel.textContent = "Devu points";
      scoreLabel.classList.remove("score-reason");
      renderQuestion();
    });
  }

  renderQuestion();
}

// Finale
const finalMessage = document.querySelector("[data-final-message]");
if (finalMessage) {
  finalMessage.textContent = data.finalMessage;
  setTimeout(() => launchConfetti(70), 500);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelector(".lightbox.open")?.classList.remove("open");
    document.querySelector(".letter-sheet.open")?.classList.remove("open");
  }
});

/* ---------- Motion & micro-interaction enhancements ---------- */
(function enhanceMotion() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Top scroll-progress bar
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  document.body.appendChild(progressBar);
  const updateProgress = () => {
    const root = document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    const pct = max > 0 ? (root.scrollTop / max) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // Scroll-reveal
  const observer = reduceMotion
    ? null
    : new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
      );

  const registerReveal = (el, delay = 0) => {
    if (!el || el.dataset.revealReady) return;
    el.dataset.revealReady = "1";
    el.classList.add("reveal");
    if (delay) el.style.setProperty("--reveal-delay", `${delay}s`);
    if (observer) observer.observe(el);
    else el.classList.add("revealed");
  };

  document
    .querySelectorAll(
      ".page-heading, .birthday-copy, .video-copy, .video-frame, .music-heading, .music-player-card, .quiz-card, .quiz-score"
    )
    .forEach((el) => registerReveal(el));

  // Stagger gallery photos and finale items
  document.querySelectorAll(".photo-card").forEach((el, i) => registerReveal(el, Math.min(i, 8) * 0.05));
  document.querySelectorAll(".finale > *").forEach((el, i) => registerReveal(el, i * 0.08));

  // Landing hero party interactions
  if (document.body.dataset.page === "home") {
    if (!reduceMotion) setTimeout(() => launchConfetti(95), 450);

    const celebrate = document.querySelector("[data-celebrate]");
    if (celebrate) celebrate.addEventListener("click", () => launchConfetti(130));

    const popAt = (x, y, color) => {
      const pieces = 16;
      for (let i = 0; i < pieces; i += 1) {
        const bit = document.createElement("span");
        bit.className = "balloon-bit";
        const angle = (Math.PI * 2 * i) / pieces;
        const dist = 40 + Math.random() * 50;
        bit.style.left = `${x}px`;
        bit.style.top = `${y}px`;
        bit.style.background = color || "#ff5d9d";
        bit.style.setProperty("--bx", `${Math.cos(angle) * dist}px`);
        bit.style.setProperty("--by", `${Math.sin(angle) * dist}px`);
        document.body.appendChild(bit);
        setTimeout(() => bit.remove(), 750);
      }
    };

    document.querySelectorAll(".balloon").forEach((balloon) => {
      balloon.addEventListener("click", () => {
        if (balloon.classList.contains("popped")) return;
        const rect = balloon.getBoundingClientRect();
        popAt(rect.left + rect.width / 2, rect.top + rect.height / 2, balloon.style.getPropertyValue("--bln"));
        balloon.classList.add("popped");
        setTimeout(() => balloon.classList.remove("popped"), 4200);
      });
    });

    if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
      const hero = document.querySelector(".birthday-hero");
      const layers = [
        { el: document.querySelector(".floating-party"), depth: 16 },
        { el: document.querySelector(".balloons"), depth: 26 },
      ];
      if (hero) {
        hero.addEventListener("pointermove", (event) => {
          const r = hero.getBoundingClientRect();
          const cx = (event.clientX - r.left) / r.width - 0.5;
          const cy = (event.clientY - r.top) / r.height - 0.5;
          layers.forEach(({ el, depth }) => {
            if (el) el.style.transform = `translate(${-cx * depth}px, ${-cy * depth}px)`;
          });
        });
        hero.addEventListener("pointerleave", () => {
          layers.forEach(({ el }) => {
            if (el) el.style.transform = "";
          });
        });
      }
    }
  }

  // Magical cursor sparkle trail (fine pointers only)
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    const sparks = ["✦", "✧", "✨", "♥"];
    const colors = ["#df7d6e", "#8775c4", "#e0b15c", "#e892b1", "#79c2b3"];
    let lastSpark = 0;
    window.addEventListener(
      "pointermove",
      (event) => {
        const now = performance.now();
        if (now - lastSpark < 55) return;
        lastSpark = now;
        const spark = document.createElement("span");
        spark.className = "cursor-spark";
        spark.textContent = sparks[Math.floor(Math.random() * sparks.length)];
        spark.style.left = `${event.clientX}px`;
        spark.style.top = `${event.clientY}px`;
        spark.style.color = colors[Math.floor(Math.random() * colors.length)];
        spark.style.fontSize = `${10 + Math.random() * 12}px`;
        spark.style.setProperty("--sx", `${Math.random() * 30 - 15}px`);
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 850);
      },
      { passive: true }
    );
  }
})();
