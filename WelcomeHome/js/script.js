document.addEventListener("DOMContentLoaded", () => {
  // 1. Live 24-Hour System Clock Sync + Late-Night Lockout Easter Egg (2:00 AM - 4:00 AM)
  const liveClock = document.getElementById("liveClock");
  const clockStatus = document.getElementById("clockStatus");
  const lateNightWarning = document.getElementById("lateNightWarning");

  function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    liveClock.textContent = `${hours}:${minutes}:${seconds}`;

    // Reference to Bug #045 (2:00 AM - 4:00 AM Unscheduled Screen Lockout)
    const hr = now.getHours();
    if (hr >= 2 && hr < 4) {
      liveClock.style.color = "#ff5959";
      clockStatus.textContent = "WINDOW FOCUS LOCKED (02:00 - 04:00)";
      clockStatus.style.color = "#9e1c1c";
      lateNightWarning.textContent =
        "Notice: Do not attempt ALT+F4 or Task Manager during late-night town hours.";
    } else {
      liveClock.style.color = "#7dff59";
      clockStatus.textContent = "SYNCED WITH HOST PC";
      clockStatus.style.color = "#3c7a22";
      lateNightWarning.textContent =
        "Town Hall is open. Remember to check in before 24:00!";
    }
  }

  updateClock();
  setInterval(updateClock, 1000);

  // 2. Bilingual Toggle (English / Traditional Chinese)
  let currentLang = "en";
  const langToggle = document.getElementById("langToggle");
  const translatableEls = document.querySelectorAll("[data-en]");
  const gameLogo = document.getElementById("gameLogo");

  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "zh" : "en";

    translatableEls.forEach((el) => {
      if (el.tagName !== "IMG") {
        el.textContent = el.getAttribute(`data-${currentLang}`);
      }
    });

    if (gameLogo) {
      gameLogo.src = gameLogo.getAttribute(`data-${currentLang}`);
      gameLogo.alt = gameLogo.getAttribute(`data-alt-${currentLang}`);
      // Adjust dimensions if the two logo files have different aspect ratios
      if (currentLang === "zh") {
        gameLogo.width = 500;
        gameLogo.height = 280;
      } else {
        gameLogo.width = 400;
        gameLogo.height = 300;
      }
    }
  });

  // 3. Retro XP Modal System
  const modalOverlay = document.getElementById("xpModalOverlay");
  const modalTitle = document.getElementById("modalTitle");
  const modalContent = document.getElementById("modalContent");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalOkBtn = document.getElementById("modalOkBtn");

  function openModal(title, htmlBody) {
    modalTitle.textContent = title;
    modalContent.innerHTML = htmlBody;
    modalOverlay.classList.remove("hidden");
  }

  function closeModal() {
    modalOverlay.classList.add("hidden");
  }

  closeModalBtn.addEventListener("click", closeModal);
  modalOkBtn.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // 4. "Install Happydale Acres (v1.0.4)" Button
  const downloadBtn = document.getElementById("downloadBtn");
  const visitorDigits = document.getElementById("visitorDigits");

  downloadBtn.addEventListener("click", () => {
    // Increment resident counter
    const currentCount = parseInt(visitorDigits.textContent, 10) + 1;
    visitorDigits.textContent = String(currentCount).padStart(6, "0");

    openModal(
      "Happydale Acres Setup (v1.0.4) — Shenzhen Interactive",
      `
        <p style="margin-bottom:8px;"><strong>Preparing to install Happydale Acres to your forever home...</strong></p>
        <ul style="margin-left:18px; margin-bottom:10px; font-size:12px; line-height:1.6;">
          <li>Extracting <code>happydale_main.exe</code> to System Tray...</li>
          <li>Initializing AI Driver: <strong>Dummy Core v4</strong>...</li>
          <li>Creating directory: <code>C:\\Program Files\\ShenzhenInteractive\\Happydale\\Data\\</code></li>
          <li>Registering system keys under <code>HKLM\\SOFTWARE\\Arrania\\Echo</code>...</li>
        </ul>
        <div style="background:#fff3cd; border:1px solid #d4b856; padding:8px; font-size:11.5px;">
          <strong>Mayor Mr. Magnus says:</strong> "Welcome, New Resident! Remember: closing the window will not stop town activities from running. Follow orders and never stay away for more than 24 hours!"
        </div>
      `
    );
  });

  // 5. "Check PC Harmony Compatibility" Button (Memory Indexing Easter Egg)
  const sysCheckBtn = document.getElementById("sysCheckBtn");

  sysCheckBtn.addEventListener("click", () => {
    const platform = navigator.platform || "Windows XP";
    const userLang = navigator.language || "en-US";
    const screenRes = `${window.screen.width}x${window.screen.height}`;

    openModal(
      "Dummy Core v4 — Host PC Indexing",
      `
        <p style="margin-bottom:8px;"><strong>Scanning local desktop environment for villager realism...</strong></p>
        <div style="background:#ffffff; border:1px solid #999; padding:8px; font-family:monospace; font-size:12px; margin-bottom:10px;">
          HOST_PLATFORM: ${platform}<br/>
          LOCALE_SETTING: ${userLang}<br/>
          DISPLAY_RES: ${screenRes}<br/>
          BACKGROUND_TRAY: READY<br/>
          HARMONY_ELIGIBILITY: 100% (PERMANENT)
        </div>
        <p style="font-size:12px; color:#2b4d1d;">
          Wonderful! Your system specifications have been indexed. Villagers will now reference your environment naturally during daily conversations.
        </p>
      `
    );
  });

  // 6. "v1.0.4 Readme.txt" Button (Critical Known Issues Excerpt)
  const readmeBtn = document.getElementById("readmeBtn");

  readmeBtn.addEventListener("click", () => {
    openModal(
      "README.TXT — HAPPYDALE ACRES (v1.0.4)",
      `
        <pre style="white-space:pre-wrap; font-family:'Courier New', monospace; font-size:11.5px; background:#fff; border:1px solid #999; padding:10px; max-height:260px; overflow-y:auto;">
========================================================
HAPPYDALE ACRES (v1.0.4 - SHENZHEN INTERACTIVE)
RELEASE DATE: OCTOBER 2005 | CD-ROM EXCLUSIVE
========================================================
CRITICAL KNOWN ISSUES / UNRESOLVED BUGS:

* Bug #045 (Unscheduled Screen Lockout):
  Between 2:00 AM and 4:00 AM, the game window may force itself to front-most focus. Attempting ALT + F4 or Task Manager may freeze mouse input.

* Bug #088 (Missing Minigame Track):
  Septyiria Tyalenai's Hide and Seek minigame fails to load BGM, defaulting to ambient wind/fog audio. Do not reinstall audio drivers.

* Bug #104 (Registry Locking):
  Registry keys under HKLM\\SOFTWARE\\Arrania\\Echo are created with SYSTEM-only access rights. Standard uninstallation may leave core system hooks intact.
        </pre>
      `
    );
  });
});
