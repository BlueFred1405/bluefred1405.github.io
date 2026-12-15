document.addEventListener("DOMContentLoaded", () => {
  // Archived Forum Thread Database (2005 International Testers & Shenzhen Interactive Staff)
  const threadsData = {
    "thread-1": {
      title: "[KNOWN ISSUE] Window won't minimize / stays on top after 2:00 AM??",
      posts: [
        {
          author: "kero_99",
          region: "EN / US",
          rank: "Closed Beta Tester",
          joined: "Sep 2005",
          postsCount: 42,
          isStaff: false,
          timestamp: "Nov 14, 2005 — 02:11 AM",
          body: `
            <p>ok is anyone else getting this on v1.0.4?? i left happydale minimized to my system tray while doing essay homework and right at 2:00 AM the game window forced itself to the front over MS Word o_O</p>
            <p>tried clicking minimize and even mashed alt + f4 and my mouse cursor froze for like 15 secs while mr magnus just stood outside my cabin door staring at the screen... pls tell me this is a bug and not some weird curfew feature lol</p>
          `,
          sig: ".:*~*:._.:*~*:._ WinXP Pro SP2 | Pentium 4 2.4GHz | 512MB DDR _.:*~*:._.:*~*:."
        },
        {
          author: "阿哲_HK05",
          region: "繁中 / HK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 68,
          isStaff: false,
          timestamp: "Nov 14, 2005 — 02:26 AM",
          body: `
            <p>樓主不是一個人！！我昨晚半夜兩點半掛機掛MSN的時候視窗也自己彈出來 = =</p>
            <p>按 Ctrl+Alt+Del 開工作管理員完全沒反應，滑鼠定格到差不多四點才恢復正常... 超恐怖的說 orz 還以為電腦中毒了</p>
          `,
          sig: "快樂谷100%全勤達成中~ ☆ 歡迎加我MSN交流攻略!!"
        },
        {
          author: "winxp_tinker",
          region: "EN / CA",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 89,
          isStaff: false,
          timestamp: "Nov 14, 2005 — 02:34 AM",
          body: `
            <div class="post-quote">Quote from: kero_99 on Nov 14, 2005, 02:11 AM<br/>"tried clicking minimize and even mashed alt + f4 and my mouse cursor froze"</div>
            <p>yeah same here, task manager is completely dead between 2am and 4am. also right before my cursor locked up, Noelle walked up to my fence and literally mentioned the exact filename of the MP3 i had playing in Winamp xD</p>
            <p>like i know Dummy Core v4 is supposed to read desktop context for "realism" or whatever, but that caught me way off guard ngl</p>
          `,
          sig: "[ Dell Dimension 4600 | SoundMAX Audio | 100% Harmony Streak: 19 Days ]"
        },
        {
          author: "Dev_Lin",
          region: "STAFF / CN",
          rank: "Shenzhen Interactive QA",
          joined: "Aug 2005",
          postsCount: 164,
          isStaff: true,
          timestamp: "Nov 14, 2005 — 03:18 AM",
          body: `
            <p>Hello testers / 各位測試員大家好：</p>
            <p>Thank you for reporting this behavior. We have logged this internally as <strong>Bug #045 (Unscheduled Screen Lockout)</strong>. Because Happydale Acres syncs directly to your PC's 24-hour real-time clock, late-night town synchronization routines can temporarily override desktop window focus.</p>
            <p><strong>Workaround:</strong> Please do NOT force-close <code>happydale_main.exe</code> during the 02:00–04:00 window, as abrupt termination may corrupt your cabin save state.<br/>（請勿在凌晨 2:00 至 4:00 期間強制關閉程式，以免存檔損毀。）</p>
            <button class="clue-trigger" data-clue="bug045">[View Attached Crash_Dump_045.log]</button>
          `,
          sig: "Shenzhen Interactive QA Team — 深圳市互動軟體"
        }
      ]
    },

    "thread-2": {
      title: "No music during Septyiria's Hide & Seek? Only wind/static",
      posts: [
        {
          author: "clover_field",
          region: "EN / UK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 27,
          isStaff: false,
          timestamp: "Nov 16, 2005 — 10:15 PM",
          body: `
            <p>hey guys quick question~ every other villager has super cute MIDI music during their daily minigames (CatNap's counting song is literally stuck in my head 24/7 ^^), but whenever I start Hide &amp; Seek with Septyiria Tyalenai, the BGM cuts out completely.</p>
            <p>all I hear is low wind + fog static and the screen goes way darker than normal. i reinstalled my audio drivers twice and rebooted but still nothing :/ anyone got a fix??</p>
          `,
          sig: "~* Happydale Acres Plot #07 *~ | IE 6.0"
        },
        {
          author: "小星_Starry",
          region: "繁中 / TW",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 53,
          isStaff: false,
          timestamp: "Nov 16, 2005 — 10:32 PM",
          body: `
            <p>推一下，我這邊也是完全沒有背景音樂！只有呼呼的風聲，而且霧濃到幾乎看不到路 &gt;&lt;</p>
            <p>順便問一下有人在時間到之前抓到過藍熊嗎？每次我快靠近他的時候角色就會自己停下來動不了...</p>
          `,
          sig: "每天準時上線找羊爸種花～ 🌻"
        },
        {
          author: "sunflower_tea",
          region: "EN / SG",
          rank: "Senior Tester",
          joined: "Sep 2005",
          postsCount: 113,
          isStaff: false,
          timestamp: "Nov 16, 2005 — 10:49 PM",
          body: `
            <p>@clover_field don't mess with your sound drivers!! i peeked inside the <code>\\Happydale\\Data\\</code> folder names (didn't edit anything, promise!) and there isn't even a .mid track assigned to Septy's event ID.</p>
            <p>@小星_Starry same!! my character freezes right before reaching him every single time. pretty sure the minigame wasn't finished before they burned the v1.0.4 CD-ROMs</p>
          `,
          sig: "Gardening with Asgore every morning 🌻 | SingNet ADSL"
        },
        {
          author: "SI_Admin",
          region: "ADMIN / CN",
          rank: "Forum Administrator",
          joined: "Aug 2005",
          postsCount: 310,
          isStaff: true,
          timestamp: "Nov 16, 2005 — 11:42 PM",
          body: `
            <p>Please stop reinstalling your system audio drivers for this issue. This is documented in the v1.0.4 manual under <strong>Bug #088 (Missing Minigame Track)</strong>.</p>
            <p>The ambient wind/fog loop is the default fallback when a minigame audio channel is unallocated. Do NOT attempt to manually insert custom <code>.wav</code> or <code>.mid</code> files into <code>C:\\Program Files\\ShenzhenInteractive\\Happydale\\Data\\</code>.</p>
            <button class="clue-trigger" data-clue="bug088">[Inspect Audio_Table_088.txt]</button>
          `,
          sig: "Shenzhen Interactive Administration — 深圳市互動軟體"
        }
      ]
    },

    "thread-3": {
      title: "[BUG #104] 'Arrania' registry key + weird Way of the Eternal Light text??",
      posts: [
        {
          author: "winxp_tinker",
          region: "EN / CA",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 89,
          isStaff: false,
          timestamp: "Nov 19, 2005 — 08:12 PM",
          body: `
            <p>ok seriously wtf is going on with the uninstaller?? i needed to free up space on my C: drive so i ran Add/Remove Programs in Control Panel, rebooted my PC, and the little sun icon was STILL sitting in my system tray ._.</p>
            <p>opened <code>regedit</code> to see what was launching it and found a key under <code>HKLM\\SOFTWARE\\Arrania\\Echo</code> that won't even let my Admin account open or delete it ("Access is denied"). what even is "Arrania"?? anyone know how to clean this out</p>
          `,
          sig: "[ Dell Dimension 4600 | SoundMAX Audio | 100% Harmony Streak: BROKEN ]"
        },
        {
          author: "沉默的猫_SZ",
          region: "简中 / CN",
          rank: "Closed Beta Tester",
          joined: "Aug 2005",
          postsCount: 138,
          isStaff: false,
          timestamp: "Nov 19, 2005 — 08:29 PM",
          body: `
            <p>我也发现了！控制面板卸载根本删不干净，注册表里 <code>Arrania\\Echo</code> 权限被锁死了，普通管理员权限改不了。</p>
            <p>劝楼主如果已经卸载了就先别重装打开，我室友超过24小时没上线，昨天重新登进去之后，Chujin 和萊恩狐一直重复同一句话，说他的小屋已经被 “重新分配为永久居住权” 了……看着挺瘆人的</p>
          `,
          sig: "深圳电信ADSL | Pentium III 1GHz 怀旧机"
        },
        {
          author: "pale_candle_05",
          region: "EN / MY",
          rank: "Archival Lurker",
          joined: "Sep 2005",
          postsCount: 20,
          isStaff: false,
          timestamp: "Nov 19, 2005 — 09:02 PM",
          body: `
            <p>wait... "Arrania"?? why does that word sound like old liturgy notes my cousin had on an old floppy disk??</p>
            <p>when i ran a hex viewer on one of the unindexed cache strings (didn't modify anything in <code>\\Data\\</code>!), there were fragments talking about the <strong>Way of the Eternal Light</strong>—except the tone wasn't peaceful at all. it kept saying the light only stays "eternal" if what was once inside doesn't come back out o_O</p>
          `,
          sig: "1514MHz | quiet nights | no reply needed"
        },
        {
          author: "阿哲_HK05",
          region: "繁中 / HK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 68,
          isStaff: false,
          timestamp: "Nov 19, 2005 — 09:27 PM",
          body: `
            <div class="post-quote">Quote from: pale_candle_05 on Nov 19, 2005, 09:02 PM<br/>"talking about the Way of the Eternal Light... it kept saying the light only stays eternal if what was once inside doesn't come back out"</div>
            <p>喂喂別嚇人好不好 = = 我剛才跟羔羊露營的時候他講到一半突然卡住，跳出一句很像聖歌還是誓詞的英文："till death do us part"…… 之後畫面就黑了兩秒才接回營火。</p>
            <p>這遊戲到底在搞什麼鬼啊 orz</p>
          `,
          sig: "快樂谷100%全勤達成中~ ☆ 歡迎加我MSN交流攻略!!"
        },
        {
          author: "pale_candle_05",
          region: "EN / MY",
          rank: "Archival Lurker",
          joined: "Sep 2005",
          postsCount: 20,
          isStaff: false,
          timestamp: "Nov 19, 2005 — 09:44 PM",
          body: `
            <p>@阿哲_HK05 "till death do us part"?? hold on—someone bookmarked a weird storefront/catalogue page with that exact phrase in the title/path right before the board started locking threads.</p>
            <p>its like a digital tombstone or something</p>
            <p>i'm not touching my registry anymore, just writing that down before mods delete this post lol</p>
          `,
          sig: "1514MHz | quiet nights | no reply needed"
        },
        {
          author: "阿哲_HK05",
          region: "繁中 / HK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 68,
          isStaff: false,
          timestamp: "Nov 19, 2005 — 09:44 PM",
          body: `
            <p>@pale_candle_05 我剛才去翻了快樂谷的官方網站，發現那個頁面已經被刪掉了，現在點進去只剩下404 Not Found</p>
          `,
          sig: "快樂谷100%全勤達成中~ ☆ 歡迎加我MSN交流攻略!!"
        },
        {
          author: "pale_candle_05",
          region: "EN / MY",
          rank: "Archival Lurker",
          joined: "Sep 2005",
          postsCount: 20,
          isStaff: false,
          timestamp: "Nov 19, 2005 — 09:45 PM",
          body: `
            <p>damn it really went 404'd. thats unfortunate :/</p>
          `,
          sig: "1514MHz | quiet nights | no reply needed"
        },
        {
          author: "Dev_Lin",
          region: "STAFF / CN",
          rank: "Shenzhen Interactive QA",
          joined: "Aug 2005",
          postsCount: 164,
          isStaff: true,
          timestamp: "Nov 19, 2005 — 10:11 PM",
          body: `
            <p>Thread warning: Please do not speculate on unverified external links or lore strings found in memory dumps.</p>
            <p><strong>Dummy Core v4</strong> uses SYSTEM-level persistence hooks (<strong>Bug #104 — Registry Locking</strong>) under <code>HKLM\\SOFTWARE\\Arrania\\Echo</code> so real-time island state tracking is not lost between Windows sessions. Standard Control Panel removal will not clear those core hooks, and external ritual/liturgy references are placeholder localization strings from an earlier internal build.</p>
            <p>This thread is now locked.</p>
            <button class="clue-trigger" data-clue="bug104">[View Registry_Hook_Note.reg]</button>
          `,
          sig: "Shenzhen Interactive QA Team — 深圳市互動軟體"
        }
      ]
    },

    "thread-4": {
      title: "Why is the Summer Heaven Resort Getaway still stuck at 25% funded??",
      posts: [
        {
          author: "sunflower_tea",
          region: "EN / SG",
          rank: "Senior Tester",
          joined: "Sep 2005",
          postsCount: 113,
          isStaff: false,
          timestamp: "Nov 21, 2005 — 03:20 PM",
          body: `
            <p>hey everyone! why has the Town Hall progress bar for the Summer Heaven Resort Getaway barely moved past <strong>25% FUNDED</strong>?? i've been doing all my chores and donating Harmony Points to Mr. Magnus every single day and it feels like it's crawling :P</p>
            <p>Toriel told me during Storytime today that "everyone goes there once their work in the valley is finished," which sounds super sweet!! hoping we hit 100% soon so we can see the beach resort</p>
          `,
          sig: "Gardening with Asgore every morning 🌻 | SingNet ADSL"
        },
        {
          author: "clover_field",
          region: "EN / UK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 27,
          isStaff: false,
          timestamp: "Nov 21, 2005 — 04:05 PM",
          body: `
            <p>bump!! mine's sitting at 25% too. Kris and Susie have dialogue hinting at a boat waiting at the dock, and Ralsei keeps telling me to "pack light because you won't need anything from the mainland."</p>
          `,
          sig: "~* Happydale Acres Plot #07 *~ | IE 6.0"
        },
        {
          author: "SI_Admin",
          region: "ADMIN / CN",
          rank: "Forum Administrator",
          joined: "Aug 2005",
          postsCount: 310,
          isStaff: true,
          timestamp: "Nov 21, 2005 — 04:51 PM",
          body: `
            <p>Keep up the wonderful community spirit, residents! Continue completing your daily tasks, maintaining 100% attendance, and following Mr. Magnus's orders. Progress toward <strong>25% FUNDED</strong> and beyond reflects steady island-wide dedication.</p>
            <p><em>Notice: Public posting on this board is now closed for archival maintenance. Thank you for making Happydale Acres your forever home! / 本討論區即日起轉為唯讀存檔模式，感謝各位居民對快樂谷莊園的支持！</em></p>
            <button class="clue-trigger" data-clue="heaven25">[Inspect Resort_Manifest_25.dat]</button>
          `,
          sig: "Shenzhen Interactive Administration — 深圳市互動軟體"
        }
      ]
    }
  };

  // Hidden ARG Technical Artifacts attached to staff posts
  const cluePayloads = {
    bug045: {
      title: "Crash_Dump_045.log [RECOVERED]",
      html: `
        <pre style="white-space:pre-wrap; font-family:'Courier New', monospace; font-size:11.5px; background:#fff; border:1px solid #999; padding:10px;">
[02:00:01] FOCUS_OVERRIDE: TRUE (User input suppressed)
[02:00:04] DUMMY_CORE_V4: Scanning active user windows...
[02:00:09] ENTITY_MAGNUS: "You are still awake. Good residents do not leave their posts."
[03:59:58] FOCUS_RELEASE: Pending next cycle.
        </pre>
      `
    },
    bug088: {
      title: "Audio_Table_088.txt [EXCERPT]",
      html: `
        <pre style="white-space:pre-wrap; font-family:'Courier New', monospace; font-size:11.5px; background:#fff; border:1px solid #999; padding:10px;">
NODE_01 (MAGNUS)   -> bgm_townhall.mid   [OK]
NODE_05 (NOELLE)   -> bgm_spotdiff.mid   [OK]
NODE_06 (CATNAP)   -> bgm_lullaby.mid    [OK]
NODE_07 (SEPTY)    -> [NULL_POINTER]     [FALLBACK: env_fog_wind.wav]
NOTE: Do not patch NODE_07. He prefers when they cannot hear him approaching.
        </pre>
      `
    },
    bug104: {
      title: "Registry_Hook_Note.reg [LOCKED]",
      html: `
        <pre style="white-space:pre-wrap; font-family:'Courier New', monospace; font-size:11.5px; background:#fff; border:1px solid #999; padding:10px;">
[HKEY_LOCAL_MACHINE\\SOFTWARE\\Arrania\\Echo]
"PersistenceMode"=dword:00000001
"AllowDeparture"=dword:00000000
"ResidentStatus"="BOUND_FOREVER"
"LiturgyRef"="WAY_OF_THE_ETERNAL_LIGHT // TILL_DEATH_DO_US_PART"
// SYSTEM ACL: Read/Delete denied to local user.
        </pre>
      `
    },
    heaven25: {
      title: "Resort_Manifest_25.dat [PARTIAL]",
      html: `
        <pre style="white-space:pre-wrap; font-family:'Courier New', monospace; font-size:11.5px; background:#fff; border:1px solid #999; padding:10px;">
FESTIVAL: SUMMER_HEAVEN_RESORT_GETAWAY
COMPLETION: 25% (4 / 16 NODES SYNCHRONIZED)
RETURN_FERRY_SCHEDULE: NONE
NOTE: "Summer Heaven" is not an island expansion. It is the final synchronization state.
        </pre>
      `
    }
  };

  // UI Elements
  const boardDirectory = document.getElementById("boardDirectory");
  const threadViewer = document.getElementById("threadViewer");
  const activeThreadHeading = document.getElementById("activeThreadHeading");
  const viewerTitlebar = document.getElementById("viewerTitlebar");
  const postsContainer = document.getElementById("postsContainer");
  const backToBoardBtn = document.getElementById("backToBoardBtn");
  const backToBoardBtnBottom = document.getElementById("backToBoardBtnBottom");

  // Modal Elements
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

  // Render & Open a Thread
  function openThread(threadId) {
    const thread = threadsData[threadId];
    if (!thread) return;

    viewerTitlebar.textContent = `📄 Viewing Thread — ${threadId.toUpperCase()}`;
    activeThreadHeading.textContent = thread.title;
    postsContainer.innerHTML = "";

    thread.posts.forEach((post, index) => {
      const postEl = document.createElement("article");
      postEl.className = "post-box";
      postEl.innerHTML = `
        <div class="post-author-col ${post.isStaff ? "staff" : ""}">
          <div class="author-name">${post.author}</div>
          <div class="region-badge">${post.region}</div>
          <div class="author-rank">${post.rank}</div>
          <div class="author-meta">
            Joined: ${post.joined}<br/>
            Posts: ${post.postsCount}
          </div>
        </div>
        <div class="post-body-col">
          <div>
            <div class="post-header-meta">
              <span>Posted: ${post.timestamp}</span>
              <span>#${index + 1}</span>
            </div>
            <div class="post-text">${post.body}</div>
          </div>
          <div class="post-sig">${post.sig}</div>
        </div>
      `;
      postsContainer.appendChild(postEl);
    });

    // Attach click listeners to any recovered log buttons inside posts
    postsContainer.querySelectorAll(".clue-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const clueKey = btn.getAttribute("data-clue");
        const clue = cluePayloads[clueKey];
        if (clue) openModal(clue.title, clue.html);
      });
    });

    boardDirectory.classList.add("hidden");
    threadViewer.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showDirectory() {
    threadViewer.classList.add("hidden");
    boardDirectory.classList.remove("hidden");
  }

  // Thread Row Click Handlers
  document.querySelectorAll(".thread-row").forEach((row) => {
    row.addEventListener("click", (e) => {
      e.preventDefault();
      const threadId = row.getAttribute("data-thread");
      openThread(threadId);
    });
  });

  backToBoardBtn.addEventListener("click", showDirectory);
  backToBoardBtnBottom.addEventListener("click", showDirectory);

  // Category Filter Buttons
  const filterBtns = document.querySelectorAll(".filter-btn");
  const threadRows = document.querySelectorAll(".thread-row");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      threadRows.forEach((row) => {
        const cat = row.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          row.classList.remove("hidden");
        } else {
          row.classList.add("hidden");
        }
      });
    });
  });

  // Bilingual Header Toggle
  let currentLang = "en";
  const langToggle = document.getElementById("langToggle");
  const translatableEls = document.querySelectorAll("[data-en]");

  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "zh" : "en";
    translatableEls.forEach((el) => {
      el.textContent = el.getAttribute(`data-${currentLang}`);
    });
  });

  // Archive Info Modal
  const archiveNoticeBtn = document.getElementById("archiveNoticeBtn");
  archiveNoticeBtn.addEventListener("click", () => {
    openModal(
      "ARCHIVE_INFO.TXT — SHENZHEN INTERACTIVE BOARD",
      `
        <p style="margin-bottom:8px;"><strong>Preservation Snapshot (November 2005)</strong></p>
        <p style="font-size:12px; line-height:1.55; margin-bottom:8px;">
          This international message board was automatically frozen following the final deployment of <strong>Happydale Acres v1.0.4</strong>. User registration, private messaging, and member profile pages were purged during server migration.
        </p>
        <p style="font-size:11.5px; color:#6b1414;">
          Note: Several attachments from beta testers remain cached in staff replies.
        </p>
      `
    );
  });
});
