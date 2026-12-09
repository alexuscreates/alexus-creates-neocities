// script.js — alexus creates

// copy buttons: <button data-copy="id-of-the-code-element">
// the "copied!" message goes in the nearest .code-example (blog posts have a few
// per window) or, if there isn't one, the window the button is in
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const code = document.getElementById(button.dataset.copy);
    const status = button
      .closest(".code-example, .window-element")
      .querySelector(".copy-status");

    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "copied!";
      status.textContent = "Copied to clipboard.";
    } catch {
      status.textContent = "Couldn't copy. Select the code and press Cmd+C.";
    }

    setTimeout(() => {
      button.textContent = "copy";
      status.textContent = "";
    }, 2000);
  });
});

// music bar: plays the songs in the tracks list
const musicBar = document.querySelector(".music-bar");

if (musicBar) {
  // add songs here. src is the file's path in your audio folder
  // the same songs, in the same order, as the tracklist on music.html
  const tracks = [
    { title: "pastel sky (demo)", src: "audio/pastel-sky.mp3" },
    { title: "cloud nine", src: "audio/cloud-nine.mp3" },
    { title: "paint.exe lullaby", src: "audio/paint-exe-lullaby.mp3" },
  ];

  const audio = musicBar.querySelector(".music-bar__audio");
  const title = musicBar.querySelector(".music-bar__title");
  const status = musicBar.querySelector(".music-bar__status");
  const seek = musicBar.querySelector(".music-bar__seek");
  const elapsed = musicBar.querySelector(".music-bar__elapsed");
  const length = musicBar.querySelector(".music-bar__length");
  const playButton = musicBar.querySelector('[data-music="play"]');
  const muteButton = musicBar.querySelector('[data-music="mute"]');
  const likeButton = musicBar.querySelector('[data-music="like"]');
  let current = 0;

  // 75 -> "1:15"
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = String(Math.floor(seconds % 60)).padStart(2, "0");
    return `${m}:${s}`;
  };

  const updateStatus = () => {
    const state = audio.paused ? "paused" : "now playing";
    status.textContent = `${state} · ${current + 1}/${tracks.length}`;
  };

  const loadTrack = (index) => {
    // the % wraps around: after the last song comes the first
    current = (index + tracks.length) % tracks.length;
    // pages inside the tutorials folder add data-root="../" to the music bar,
    // so the audio path still points at the audio folder one level up
    audio.src = (musicBar.dataset.root || "") + tracks[current].src;
    title.textContent = tracks[current].title;
    seek.value = 0;
    seek.style.setProperty("--progress", "0%");
    elapsed.textContent = "0:00";
    updateStatus();
  };

  const changeTrack = (step) => {
    const wasPlaying = !audio.paused;
    loadTrack(current + step);
    if (wasPlaying) audio.play();
  };

  playButton.addEventListener("click", () => {
    if (audio.paused) audio.play();
    else audio.pause();
  });

  musicBar
    .querySelector('[data-music="prev"]')
    .addEventListener("click", () => changeTrack(-1));
  musicBar
    .querySelector('[data-music="next"]')
    .addEventListener("click", () => changeTrack(1));

  // the audio element tells us when it plays or pauses
  audio.addEventListener("play", () => {
    musicBar.classList.add("music-bar--playing");
    playButton.setAttribute("aria-label", "pause");
    updateStatus();
  });

  audio.addEventListener("pause", () => {
    musicBar.classList.remove("music-bar--playing");
    playButton.setAttribute("aria-label", "play");
    updateStatus();
  });

  // runs once the song's length is known
  audio.addEventListener("loadedmetadata", () => {
    seek.max = Math.floor(audio.duration);
    length.textContent = formatTime(audio.duration);
  });

  // runs a few times a second while playing
  audio.addEventListener("timeupdate", () => {
    const percent = (audio.currentTime / audio.duration) * 100 || 0;
    seek.value = Math.floor(audio.currentTime);
    seek.style.setProperty("--progress", `${percent}%`);
    elapsed.textContent = formatTime(audio.currentTime);
    seek.setAttribute(
      "aria-valuetext",
      `${elapsed.textContent} of ${length.textContent}`,
    );
  });

  // dragging the seek bar jumps the song
  seek.addEventListener("input", () => {
    audio.currentTime = seek.value;
  });

  // when a song ends, play the next one
  audio.addEventListener("ended", () => {
    loadTrack(current + 1);
    audio.play();
  });

  muteButton.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteButton.setAttribute("aria-pressed", String(audio.muted));
    musicBar.classList.toggle("music-bar--muted", audio.muted);
  });

  likeButton.addEventListener("click", () => {
    const liked = likeButton.getAttribute("aria-pressed") === "true";
    likeButton.setAttribute("aria-pressed", String(!liked));
  });

  loadTrack(0);
}

// filter buttons (blog, snippets, tutorials, resources)
// each button has data-filter="css" and each item has data-tags="css layout".
// clicking a button hides every item whose tags don't include that word.
// I use the hidden attribute instead of a class, so the browser and
// screen readers both treat the hidden items as gone.
const filterButtons = document.querySelectorAll("[data-filter]");
const filterItems = document.querySelectorAll("[data-tags]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.dataset.filter;

    // only the clicked button stays pressed
    filterButtons.forEach((otherButton) => {
      otherButton.setAttribute("aria-pressed", otherButton === button);
    });

    filterItems.forEach((item) => {
      const tags = item.dataset.tags.split(" ");
      item.hidden = choice !== "all" && !tags.includes(choice);
    });
  });
});
