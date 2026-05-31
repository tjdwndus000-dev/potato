// Replace these sample entries with real daily playlist data when audio and covers are ready.
const playlist = [
  {
    title: "Highway to Hell",
    artist: "ACDC",
    cover: "public 2/images-10.jpeg",
    audio: "assets/audio/track-1.mp3",
    duration: 34,
    releaseYear: "1979",
    accentColor: "#f2e85c",
    playerGradient: "radial-gradient(circle at 18% 18%, rgba(242, 232, 92, 0.26), transparent 30rem), radial-gradient(circle at 88% 26%, rgba(255, 36, 56, 0.18), transparent 24rem), linear-gradient(135deg, #080806, #211c10 55%, #090909)",
    stageGradient: "radial-gradient(circle at 50% 18%, rgba(242, 232, 92, 0.28), transparent 18rem), linear-gradient(145deg, #111710, #081925 58%, #070707)",
    coverBg: "#f2e85c",
    inkColor: "#111111"
  },
  {
    title: "RISE AND SHINE",
    artist: "Sample Band",
    cover: "public 2/R-018_9473862_US.jpg",
    audio: "assets/audio/track-2.mp3",
    duration: 38,
    releaseYear: "2025",
    accentColor: "#4f61ff",
    playerGradient: "radial-gradient(circle at 16% 22%, rgba(79, 97, 255, 0.32), transparent 30rem), radial-gradient(circle at 86% 20%, rgba(216, 215, 226, 0.14), transparent 22rem), linear-gradient(135deg, #040613, #111a3e 54%, #050507)",
    stageGradient: "radial-gradient(circle at 48% 16%, rgba(79, 97, 255, 0.34), transparent 19rem), linear-gradient(145deg, #071025, #111943 58%, #050607)",
    coverBg: "#d8d7e2",
    inkColor: "#2435d9"
  },
  {
    title: "DEGLORIFYING CEOS",
    artist: "Sample Band",
    cover: "public 2/1059819.jpg",
    audio: "assets/audio/track-3.mp3",
    duration: 36,
    releaseYear: "2024",
    accentColor: "#ff2438",
    playerGradient: "radial-gradient(circle at 20% 20%, rgba(255, 36, 56, 0.32), transparent 30rem), radial-gradient(circle at 88% 24%, rgba(242, 232, 92, 0.12), transparent 22rem), linear-gradient(135deg, #120405, #331015 54%, #050505)",
    stageGradient: "radial-gradient(circle at 48% 18%, rgba(255, 36, 56, 0.32), transparent 19rem), linear-gradient(145deg, #1d0709, #130d17 58%, #050505)",
    coverBg: "#ff2438",
    inkColor: "#111111"
  },
  {
    title: "Plug in Baby",
    artist: "Muse",
    cover: "public 2/RKL4LcMrqVRg0GCMbsYpiN7zNgvyAxRHS0DOsvtulJfVbjfnusrf7OxWoX37ObMyMKDnoQ4tD1MXs_QUgbKb7Q.webp",
    audio: "assets/audio/track-4.mp3",
    duration: 41,
    releaseYear: "2001",
    accentColor: "#ff6b18",
    playerGradient: "radial-gradient(circle at 18% 20%, rgba(255, 107, 24, 0.32), transparent 30rem), radial-gradient(circle at 88% 22%, rgba(242, 232, 92, 0.14), transparent 23rem), linear-gradient(135deg, #120806, #35180b 55%, #050505)",
    stageGradient: "radial-gradient(circle at 50% 18%, rgba(255, 107, 24, 0.34), transparent 19rem), linear-gradient(145deg, #1f0b05, #122033 58%, #050505)",
    coverBg: "#ff6b18",
    inkColor: "#111111"
  },
  {
    title: "KEY SOFT SKILLS",
    artist: "Sample Band",
    cover: "public 2/NirvanaNevermindalbumcover.jpg",
    audio: "assets/audio/track-5.mp3",
    duration: 33,
    releaseYear: "2023",
    accentColor: "#f5f3e7",
    playerGradient: "radial-gradient(circle at 18% 22%, rgba(245, 243, 231, 0.18), transparent 29rem), radial-gradient(circle at 86% 18%, rgba(79, 97, 255, 0.18), transparent 22rem), linear-gradient(135deg, #060606, #1b1b1b 55%, #050505)",
    stageGradient: "radial-gradient(circle at 50% 18%, rgba(245, 243, 231, 0.2), transparent 18rem), linear-gradient(145deg, #080808, #141a24 58%, #050505)",
    coverBg: "#111111",
    inkColor: "#f5f3e7"
  }
];

const stickerImages = [
  "public/emoji 1.png",
  "public/image 2.png",
  "public/image 3.png",
  "public/image 4.png",
  "public/image 5.png",
  "public/image 6.png",
  "public/image 7.png"
];
const fallbackTickMs = 100;

const state = {
  currentIndex: 0,
  isPlaying: false,
  hasEntered: false,
  mode: "emoji",
  virtualTime: 0,
  timer: null,
  dragTarget: null,
  dragOffset: { x: 0, y: 0 }
};

const els = {
  introScreen: document.querySelector("#introScreen"),
  playerScreen: document.querySelector("#playerScreen"),
  introCoverArc: document.querySelector("#introCoverArc"),
  introDate: document.querySelector("#introDate"),
  introPlayBtn: document.querySelector("#introPlayBtn"),
  backBtn: document.querySelector("#backBtn"),
  playlistTitle: document.querySelector("#playlistTitle"),
  stage: document.querySelector("#stage"),
  activeCover: document.querySelector("#activeCover"),
  trackTitle: document.querySelector("#trackTitle"),
  trackArtist: document.querySelector("#trackArtist"),
  equalizer: document.querySelector("#equalizer"),
  stickerLayer: document.querySelector("#stickerLayer"),
  playlistStrip: document.querySelector("#playlistStrip"),
  prevBtn: document.querySelector("#prevBtn"),
  playBtn: document.querySelector("#playBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  progressTrack: document.querySelector("#progressTrack"),
  progressFill: document.querySelector("#progressFill"),
  currentTime: document.querySelector("#currentTime"),
  duration: document.querySelector("#duration"),
  emojiGrid: document.querySelector("#emojiGrid"),
  typoInput: document.querySelector("#typoInput"),
  emojiMode: document.querySelector("#emojiMode"),
  textMode: document.querySelector("#textMode"),
  clearDecor: document.querySelector("#clearDecor"),
  audio: document.querySelector("#audioPlayer")
};

function init() {
  setDateCopy();
  renderIntroCovers();
  renderPlaylistStrip();
  renderEmojiGrid();
  renderEqualizer();
  bindEvents();
  loadTrack(0);
}

function setDateCopy() {
  const label = new Date().toLocaleDateString("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "short"
  });
  els.introDate.textContent = `${label} / ${playlist.length} TRACK LINEUP`;
}

function bindEvents() {
  els.introPlayBtn.addEventListener("click", enterFestival);
  els.backBtn.addEventListener("click", showIntro);
  els.playBtn.addEventListener("click", togglePlay);
  els.prevBtn.addEventListener("click", prevTrack);
  els.nextBtn.addEventListener("click", nextTrack);
  els.progressTrack.addEventListener("click", seek);
  els.stage.addEventListener("click", placeDecoration);
  els.clearDecor.addEventListener("click", () => {
    els.stickerLayer.innerHTML = "";
  });
  els.emojiMode.addEventListener("click", () => setMode("emoji"));
  els.textMode.addEventListener("click", () => setMode("text"));
  els.audio.addEventListener("timeupdate", syncFromAudio);
  els.audio.addEventListener("ended", nextTrack);
  els.audio.addEventListener("error", startVirtualPlayback);
  window.addEventListener("pointermove", dragMove);
  window.addEventListener("pointerup", dragEnd);
  window.addEventListener("resize", renderEqualizer);
}

function enterFestival() {
  state.hasEntered = true;
  els.introScreen.classList.remove("is-active");
  els.playerScreen.classList.add("is-active");
  loadTrack(0);
  play();
}

function showIntro() {
  pause();
  els.playerScreen.classList.remove("is-active");
  els.introScreen.classList.add("is-active");
}

function renderIntroCovers() {
  els.introCoverArc.innerHTML = "";
  const lineupSettings = [
    { size: 0.92, tilt: -13, y: 36 },
    { size: 1.02, tilt: -4, y: 4 },
    { size: 1.08, tilt: 0, y: -18 },
    { size: 1.04, tilt: 7, y: -2 },
    { size: 0.94, tilt: 13, y: 28 }
  ];
  const track = document.createElement("div");

  track.className = "intro-marquee-track";

  [...playlist, ...playlist].forEach((song, index) => {
    const slot = document.createElement("div");
    const card = createCoverCard(song, "intro-card");
    const setting = lineupSettings[index % playlist.length];

    slot.className = "intro-lineup-slot";
    slot.style.setProperty("--orbit-size", setting.size);
    slot.style.setProperty("--tilt", `${setting.tilt}deg`);
    slot.style.setProperty("--lift", `${setting.y}px`);
    if (index >= playlist.length) {
      slot.setAttribute("aria-hidden", "true");
    }
    card.style.setProperty("--accent", song.accentColor);
    slot.appendChild(card);
    track.appendChild(slot);
  });

  els.introCoverArc.appendChild(track);
}

function renderPlaylistStrip() {
  els.playlistStrip.innerHTML = "";
  playlist.forEach((track, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "strip-track";
    button.dataset.index = index;
    button.style.setProperty("--accent", track.accentColor);
    button.appendChild(createCoverCard(track, "strip-cover"));
    button.addEventListener("click", () => {
      loadTrack(index);
      play();
    });
    els.playlistStrip.appendChild(button);
  });
}

function renderEmojiGrid() {
  els.emojiGrid.innerHTML = "";
  stickerImages.forEach((src, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = index === 0 ? "is-selected" : "";
    button.setAttribute("aria-label", "랜덤 이미지 스티커 모드");
    button.innerHTML = `<img src="${src}" alt="">`;
    button.addEventListener("click", () => {
      els.emojiGrid.querySelectorAll("button").forEach((item) => item.classList.remove("is-selected"));
      button.classList.add("is-selected");
      setMode("emoji");
    });
    els.emojiGrid.appendChild(button);
  });
}

function renderEqualizer() {
  const barCount = window.innerWidth < 700 ? 20 : 34;
  els.equalizer.innerHTML = "";

  for (let index = 0; index < barCount; index += 1) {
    const bar = document.createElement("span");
    bar.className = "eq-bar";
    bar.style.setProperty("--h", 30 + Math.round(Math.abs(Math.sin(index * 0.8)) * 56));
    bar.style.setProperty("--delay", `${index * -0.04}s`);
    bar.style.setProperty("--speed", `${0.48 + (index % 5) * 0.07}s`);
    els.equalizer.appendChild(bar);
  }
}

function createCoverCard(track, className) {
  const card = document.createElement("article");
  card.className = `cover-card ${className} ${track.cover ? "has-image" : ""}`;
  if (className.includes("intro-card")) {
    card.tabIndex = 0;
    card.setAttribute("aria-label", `${track.title}, ${track.artist}, ${track.releaseYear}`);
  }
  card.style.setProperty("--cover-bg", track.coverBg);
  card.style.setProperty("--cover-ink", track.inkColor);
  card.style.setProperty("--accent", track.accentColor);
  card.innerHTML = `
    ${track.cover ? `<img class="cover-image" src="${track.cover}" alt="${track.title} album cover">` : ""}
    <span class="cover-code">ROOM ${playlist.indexOf(track) + 1}</span>
    <strong class="cover-title">${track.title}</strong>
    <span class="cover-meta">
      <small>${track.artist}</small>
      <small>${track.releaseYear}</small>
    </span>
  `;
  return card;
}

function loadTrack(index) {
  state.currentIndex = (index + playlist.length) % playlist.length;
  state.virtualTime = 0;
  const track = currentTrack();

  els.audio.src = track.audio;
  els.audio.load();
  els.activeCover.replaceChildren(createCoverCard(track, "stage-cover"));
  els.trackTitle.textContent = track.title;
  els.trackArtist.textContent = track.artist;
  els.duration.textContent = formatTime(track.duration);
  document.documentElement.style.setProperty("--accent", track.accentColor);
  document.documentElement.style.setProperty("--player-gradient", track.playerGradient);
  document.documentElement.style.setProperty("--stage-gradient", track.stageGradient);
  setProgress(0);

  document.querySelectorAll(".strip-track").forEach((button) => {
    button.classList.toggle("is-active", Number(button.dataset.index) === state.currentIndex);
  });
}

function currentTrack() {
  return playlist[state.currentIndex];
}

function togglePlay() {
  if (state.isPlaying) {
    pause();
  } else {
    play();
  }
}

function play() {
  state.isPlaying = true;
  document.body.classList.add("is-playing");
  els.playBtn.textContent = "PAUSE";

  const attempt = els.audio.play();
  if (attempt && typeof attempt.catch === "function") {
    attempt.catch(startVirtualPlayback);
  }
  startVirtualPlayback();
}

function pause() {
  state.isPlaying = false;
  document.body.classList.remove("is-playing");
  els.playBtn.textContent = "PLAY";
  els.audio.pause();
  stopVirtualPlayback();
}

function prevTrack() {
  loadTrack(state.currentIndex - 1);
  if (state.isPlaying) play();
}

function nextTrack() {
  loadTrack(state.currentIndex + 1);
  if (state.isPlaying) play();
}

function startVirtualPlayback() {
  if (state.timer || !state.isPlaying) return;

  // Missing sample audio should not stop the prototype, so virtual timing drives the motion.
  state.timer = window.setInterval(() => {
    state.virtualTime += fallbackTickMs / 1000;
    if (state.virtualTime >= currentTrack().duration) {
      nextTrack();
      return;
    }
    setProgress(state.virtualTime);
    animateBars();
  }, fallbackTickMs);
}

function stopVirtualPlayback() {
  window.clearInterval(state.timer);
  state.timer = null;
}

function syncFromAudio() {
  if (!Number.isFinite(els.audio.duration)) return;
  state.virtualTime = els.audio.currentTime;
  setProgress(els.audio.currentTime);
  animateBars();
}

function animateBars() {
  els.equalizer.querySelectorAll(".eq-bar").forEach((bar, index) => {
    const wave = Math.abs(Math.sin(state.virtualTime * 2.7 + index * 0.63));
    bar.style.setProperty("--h", 18 + Math.round(wave * 76));
  });
  animateStickers();
}

function animateStickers() {
  els.stickerLayer.querySelectorAll(".image-sticker").forEach((sticker, index) => {
    const phase = Number(sticker.dataset.phase || 0);
    const wave = Math.abs(Math.sin(state.virtualTime * 3.2 + phase + index * 0.55));
    sticker.style.setProperty("--pulse", (0.9 + wave * 0.32).toFixed(2));
    sticker.style.setProperty("--bounce", `${Math.round(wave * 22)}px`);
  });
}

function setProgress(time) {
  const percent = Math.min(100, Math.max(0, (time / currentTrack().duration) * 100));
  els.progressFill.style.width = `${percent}%`;
  els.currentTime.textContent = formatTime(time);
}

function seek(event) {
  const rect = els.progressTrack.getBoundingClientRect();
  const nextTime = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)) * currentTrack().duration;
  state.virtualTime = nextTime;
  els.audio.currentTime = nextTime;
  setProgress(nextTime);
}

function setMode(mode) {
  state.mode = mode;
  els.emojiMode.classList.toggle("is-selected", mode === "emoji");
  els.textMode.classList.toggle("is-selected", mode === "text");
}

function placeDecoration(event) {
  if (event.target.closest(".decor-item") || event.target.closest(".active-cover")) return;

  const rect = els.stage.getBoundingClientRect();
  const item = state.mode === "emoji" ? document.createElement("img") : document.createElement("span");
  item.className = `decor-item ${state.mode === "emoji" ? "image-sticker" : "typo-sticker"}`;
  item.style.left = `${event.clientX - rect.left}px`;
  item.style.top = `${event.clientY - rect.top}px`;
  item.style.setProperty("--rot", `${Math.round(Math.random() * 18 - 9)}deg`);
  item.style.setProperty("--pulse", 1);
  item.style.setProperty("--bounce", "0px");
  if (state.mode === "emoji") {
    item.src = randomStickerImage();
    item.alt = "random rock sticker";
    item.dataset.phase = (Math.random() * Math.PI * 2).toFixed(2);
  } else {
    item.textContent = els.typoInput.value.trim() || "LOUDER!";
  }
  item.addEventListener("pointerdown", dragStart);
  els.stickerLayer.appendChild(item);
}

function randomStickerImage() {
  return stickerImages[Math.floor(Math.random() * stickerImages.length)];
}

function dragStart(event) {
  const target = event.currentTarget;
  const stageRect = els.stage.getBoundingClientRect();
  const itemRect = target.getBoundingClientRect();

  state.dragTarget = target;
  state.dragOffset.x = event.clientX - itemRect.left - itemRect.width / 2;
  state.dragOffset.y = event.clientY - itemRect.top - itemRect.height / 2;
  target.classList.add("is-dragging");
  target.setPointerCapture(event.pointerId);
  target.style.left = `${itemRect.left - stageRect.left + itemRect.width / 2}px`;
  target.style.top = `${itemRect.top - stageRect.top + itemRect.height / 2}px`;
  event.stopPropagation();
}

function dragMove(event) {
  if (!state.dragTarget) return;

  const rect = els.stage.getBoundingClientRect();
  const x = event.clientX - rect.left - state.dragOffset.x;
  const y = event.clientY - rect.top - state.dragOffset.y;
  state.dragTarget.style.left = `${Math.max(18, Math.min(rect.width - 18, x))}px`;
  state.dragTarget.style.top = `${Math.max(18, Math.min(rect.height - 18, y))}px`;
}

function dragEnd() {
  if (!state.dragTarget) return;
  state.dragTarget.classList.remove("is-dragging");
  state.dragTarget = null;
}

function formatTime(seconds) {
  const safeSeconds = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(safeSeconds / 60)}:${String(safeSeconds % 60).padStart(2, "0")}`;
}

init();
