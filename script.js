document.addEventListener("DOMContentLoaded", () => {

  // ===================== DATA LAYER =====================

  let SITE_DATA = {
    herName: "Loading...",
    yourName: "",
    message: "",
    photos: ["assets/images/image1.jpg"],
    music: ""
  };

  // 👉 Firebase view.html will call this
  window.setSiteData = function (data) {

    SITE_DATA = data;

    if (title) {
      title.innerText =
        `Will You be my Valentine ${SITE_DATA.herName}? `;
    }

    memories = SITE_DATA.photos.map(p => ({ src: p }));
  };


  // ===================== ELEMENTS =====================

  const yesBtn = document.getElementById("yes");
  const noBtn = document.getElementById("no");
  const timeDisplay = document.getElementById("time");
  const result = document.getElementById("result");
  const title = document.getElementById("title");

  if (!yesBtn || !noBtn || !timeDisplay) {
    console.log("❌ Required elements not found in HTML");
    return;
  }

  title.innerText =
    `Will You be my Valentine ${SITE_DATA.herName}?`;


  // ===================== TIMER =====================

  let startTime = Date.now();

  const timerInterval = setInterval(() => {
    timeDisplay.textContent =
      ((Date.now() - startTime) / 1000).toFixed(1);
  }, 100);


  // ===================== FLOATING BUTTONS =====================

  function moveButton(btn) {

    const maxX =
      document.body.clientWidth -
      btn.offsetWidth - 20;

    const maxY =
      window.innerHeight -
      btn.offsetHeight - 20;

    btn.style.position = "absolute";

    btn.style.left =
      Math.random() * maxX + "px";

    btn.style.top =
      Math.random() * maxY + "px";
  }

  window.onload = () => {
    moveButton(yesBtn);
    moveButton(noBtn);

    // SPEED CONTROL
    setInterval(() => moveButton(yesBtn), 1600);   // slow
    setInterval(() => moveButton(noBtn), 350);     // FAST
  };

  document.addEventListener("mousemove", e => {

    const r = noBtn.getBoundingClientRect();

    const d = Math.hypot(
      e.clientX - (r.left + r.width / 2),
      e.clientY - (r.top + r.height / 2)
    );

    if (d < 200) moveButton(noBtn);
  });


  // ===================== NO BUTTON =====================

  noBtn.onclick = () => {
    result.textContent = "Are you sure? 😏";
  };


  // ===================== MEMORIES =====================

  let memories =
    SITE_DATA.photos.map(p => ({ src: p }));


  // ===================== YES BUTTON =====================

  yesBtn.onclick = () => {

    clearInterval(timerInterval);

    yesBtn.remove();
    noBtn.remove();

    // if (SITE_DATA.music) {
    //   const audio = new Audio(SITE_DATA.music);
    //   audio.play();
    // }

    const overlay = document.createElement("div");
    overlay.className = "overlay";
    document.body.appendChild(overlay);

    showMenu(overlay, timeDisplay.textContent);

    setTimeout(() =>
      (overlay.style.opacity = "1"), 50
    );
  };


  // ===================== MENU =====================

  function showMenu(overlay, timeTaken) {

    overlay.innerHTML = `
      <div class="menu">

        <h2>
          ${SITE_DATA.herName}
          said YES in
          ${timeTaken}s 💖
        </h2>

        <div class="menu-grid">

          <div class="menu-card" id="memories">
            <span>💕</span>Memories
          </div>

          <div class="menu-card" id="taglines">
            <span>✨</span>Notes For You
          </div>

          

          <div class="menu-card" id="game">
            <span>🎮</span>Fun Game
          </div>

        </div>
      </div>
    `;

    document.getElementById("memories").onclick =
      () => showMemories(overlay, timeTaken);

    document.getElementById("game").onclick =
      () => showGame(overlay, timeTaken);

    // 👉 NEW TAGLINES
    document.getElementById("taglines").onclick =
      () => showTaglines(overlay, timeTaken);
  }


  // ===================== TAGLINES (MESSAGE) =====================

  function showTaglines(overlay, timeTaken) {

  overlay.innerHTML = "";

  const back = document.createElement("button");
  back.className = "back-btn";
  back.textContent = "← Back";

  back.onclick = () =>
    showMenu(overlay, timeTaken);

  const box = document.createElement("div");
  box.className = "tagline-box";

  box.innerHTML = `
    <h2>Message for You 💌</h2>

    <p class="tagline-text">
      ${SITE_DATA.message || "No message added yet 💛"}
    </p>

    <p class="from-text">
      — From ${SITE_DATA.yourName || "Someone Special"} 💖
    </p>
  `;

  overlay.appendChild(back);
  overlay.appendChild(box);
}



  // ===================== MEMORIES SCREEN =====================

  function showMemories(overlay, timeTaken) {

  overlay.innerHTML = "";

  const back = document.createElement("button");
  back.className = "back-btn";
  back.textContent = "← Back";

  back.onclick = () =>
    showMenu(overlay, timeTaken);

  const playlist = document.createElement("div");
  playlist.className = "playlist";

  memories.forEach((m, i) => {

    const track = document.createElement("div");
    track.className = "track";

    track.innerHTML = `
      <img src="${m.src}">
      <p>Memory ${i + 1}</p>
      <span class="play-icon" data-src="${m.src}">🔍</span>
    `;

    // 👉 CLICK ANYWHERE ON TRACK
    track.onclick = () => showPhoto(m.src);

    playlist.appendChild(track);
  });

  overlay.appendChild(back);
  overlay.appendChild(playlist);
}



  // ===================== GAME =====================

  function showGame(overlay, timeTaken) {

    overlay.innerHTML = "";

    const back =
      document.createElement("button");

    back.className = "back-btn";
    back.textContent = "← Back";

    back.onclick = () =>
      showMenu(overlay, timeTaken);

    const game =
      document.createElement("div");

    game.className = "game-container";

    const img =
      document.createElement("img");

    img.src = SITE_DATA.photos[0];
    img.className = "game-image";

    const grid =
      document.createElement("div");

    grid.className = "card-grid";

    const message =
      document.createElement("div");

    message.className = "game-text";

    message.style.color = "#ff4d6d";
    message.style.fontSize = "1.4rem";
    message.style.marginTop = "10px";

    let clicks = 0;

    for (let i = 0; i < 64; i++) {

      const card =
        document.createElement("div");

      card.className = "card";

      card.onclick = () => {

        if (card.classList.contains("revealed"))
          return;

        card.classList.add("revealed");
        clicks++;

        if (clicks === 10) {
          img.style.opacity = "1";

          message.textContent =
            "Always You";
        }
      };

      grid.appendChild(card);
    }

    game.appendChild(img);
    game.appendChild(grid);

    overlay.appendChild(back);
    overlay.appendChild(game);

    const hint = document.createElement("p");
    hint.className = "game-hint";
    hint.innerText =
      "Click on the boxes… you will see some magic ✨";

    overlay.appendChild(hint);
    overlay.appendChild(message);
  }

  function showPhoto(src) {

  const popup = document.createElement("div");
  popup.className = "photo-popup";

  popup.innerHTML = `
    <span class="close-btn">&times;</span>
    <img src="${src}">
  `;

  popup.querySelector(".close-btn")
    .onclick = () => popup.remove();

  popup.onclick = e =>
    e.target === popup && popup.remove();

  document.body.appendChild(popup);
}


});
