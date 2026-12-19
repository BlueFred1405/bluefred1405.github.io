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
    },

    "thread-5": {
      title: "does anyone else feel like spot the difference resets weirdly??",
      posts: [
        {
          author: "holidaygirl1225",
          region: "EN / US",
          rank: "Resident Member",
          joined: "Sep 2005",
          postsCount: 58,
          isStaff: false,
          timestamp: "Nov 10, 2005 — 07:55 PM",
          body: `
            <p>hi!! quick question about the spot the difference activity :3 sometimes when i get right to the last difference, the two pictures snap back to round 1 like i didn't finish it, even though the timer didn't run out yet...</p>
            <p>it's not super annoying or anything!! i actually like playing it over and over, just wondered if anyone else noticed the board resetting mid-round?</p>
          `,
          sig: "<a href=\"holidaygirl1225-blog774.html\" style=\"color:inherit; text-decoration:none;\">1225 ☆ winter lights &amp; cozy mornings</a>"
        },
        {
          author: "小星_Starry",
          region: "繁中 / TW",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 53,
          isStaff: false,
          timestamp: "Nov 10, 2005 — 08:19 PM",
          body: `
            <p>我有遇過一次！畫面閃一下就跳回第一關，害我愣了一下還以為自己點錯 &gt;&lt;</p>
            <p>不過再玩一次好像也滿順的，沒有當機。</p>
          `,
          sig: "每天準時上線找羊爸種花～ 🌻"
        },
        {
          author: "holidaygirl1225",
          region: "EN / US",
          rank: "Resident Member",
          joined: "Sep 2005",
          postsCount: 58,
          isStaff: false,
          timestamp: "Nov 10, 2005 — 08:47 PM",
          body: `
            <p>hehe okay good, glad it wasn't just my mouse!! thanks for checking ~*</p>
          `,
          sig: "<a href=\"holidaygirl1225-blog774.html\" style=\"color:inherit; text-decoration:none;\">1225 ☆ winter lights &amp; cozy mornings</a>"
        }
      ]
    },

    "thread-6": {
      title: "Cabin wallpaper keeps changing back to plain white overnight",
      posts: [
        {
          author: "阿哲_HK05",
          region: "繁中 / HK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 68,
          isStaff: false,
          timestamp: "Nov 11, 2005 — 10:40 PM",
          body: `
            <p>昨天花了好幾個小時存和諧點數換了花紋壁紙，結果今天早上開起來又變回全白牆壁 = =</p>
            <p>有人知道存檔是不是沒寫入嗎？每次重設都要重新擺一次家具超累的 orz</p>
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
          timestamp: "Nov 11, 2005 — 11:02 PM",
          body: `
            <p>check if your cabin save file is marked read-only or if you closed the window with the red X instead of saving at the Town Hall board. happened to my rug twice.</p>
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
          timestamp: "Nov 11, 2005 — 11:19 PM",
          body: `
            <p>Logged as <strong>Bug #052</strong>. Certain interior customization states revert during midnight maintenance passes if the user exits before daily ledger sync completes.</p>
          `,
          sig: "Shenzhen Interactive QA Team — 深圳市互動軟體"
        }
      ]
    },

    "thread-7": {
      title: "Best gifts / crops for Asgore & Toriel's garden plot?",
      posts: [
        {
          author: "小星_Starry",
          region: "繁中 / TW",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 53,
          isStaff: false,
          timestamp: "Nov 12, 2005 — 04:15 PM",
          body: `
            <p>想請問大家，羊爸跟 Toriel 每天早上在花園的時候，送哪種花或茶葉好感度加最多呀？我送了兩次小雛菊他們都笑得很開心～</p>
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
          timestamp: "Nov 12, 2005 — 05:30 PM",
          body: `
            <p>golden tea leaves + morning watering gives the biggest boost!! Toriel usually shares a sweet storytime tip right after and Asgore gives extra Harmony Points ^^</p>
          `,
          sig: "Gardening with Asgore every morning 🌻 | SingNet ADSL"
        }
      ]
    },

    "thread-8": {
      title: "CatNap lullaby minigame audio stretches / slows down on XP",
      posts: [
        {
          author: "沉默的猫_SZ",
          region: "简中 / CN",
          rank: "Closed Beta Tester",
          joined: "Aug 2005",
          postsCount: 138,
          isStaff: false,
          timestamp: "Nov 13, 2005 — 08:40 PM",
          body: `
            <p>玩猫眠安抚小游戏的时候，如果后台开着下载软件，背景音乐会突然拉长变慢，听着有点困又有点怪……大家有遇到音调漂移吗？</p>
          `,
          sig: "深圳电信ADSL | Pentium III 1GHz 怀旧机"
        },
        {
          author: "clover_field",
          region: "EN / UK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 27,
          isStaff: false,
          timestamp: "Nov 13, 2005 — 09:12 PM",
          body: `
            <p>yes!! whenever CPU usage spikes on my old PC the lullaby stretches out like a slow tape. actually kinda fits the sleepy vibe until it loops for 10 minutes straight lol</p>
          `,
          sig: "~* Happydale Acres Plot #07 *~ | IE 6.0"
        }
      ]
    },

    "thread-9": {
      title: "did kris & susie say anything strange near the dock today?",
      posts: [
        {
          author: "holidaygirl1225",
          region: "EN / US",
          rank: "Resident Member",
          joined: "Sep 2005",
          postsCount: 58,
          isStaff: false,
          timestamp: "Nov 15, 2005 — 08:50 PM",
          body: `
            <p>hey! earlier when i walked past the dock, kris didn't say much like usual, and susie kept looking out toward the fog instead of joking around ._.</p>
            <p>maybe it's just scripted idle lines for the new build, or maybe i caught them right when their routine was ending? it felt a little quiet compared to usual.</p>
          `,
          sig: "<a href=\"holidaygirl1225-blog774.html\" style=\"color:inherit; text-decoration:none;\">1225 ☆ winter lights &amp; cozy mornings</a>"
        },
        {
          author: "kero_99",
          region: "EN / US",
          rank: "Closed Beta Tester",
          joined: "Sep 2005",
          postsCount: 42,
          isStaff: false,
          timestamp: "Nov 15, 2005 — 09:18 PM",
          body: `
            <p>yeah susie has a few lines near the water that sound way more serious than her normal stuff. probably leftover test dialogue from an earlier build.</p>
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
          timestamp: "Nov 15, 2005 — 09:41 PM",
          body: `
            <p>我昨天在碼頭邊也看到他們站著不動，看久了還滿安靜的。</p>
          `,
          sig: "快樂谷100%全勤達成中~ ☆ 歡迎加我MSN交流攻略!!"
        },
        {
          author: "holidaygirl1225",
          region: "EN / US",
          rank: "Resident Member",
          joined: "Sep 2005",
          postsCount: 58,
          isStaff: false,
          timestamp: "Nov 15, 2005 — 10:04 PM",
          body: `
            <p>yeah, probably just idle lines!! thanks everyone ~*</p>
          `,
          sig: "<a href=\"holidaygirl1225-blog774.html\" style=\"color:inherit; text-decoration:none;\">1225 ☆ winter lights &amp; cozy mornings</a>"
        }
      ]
    },

    "thread-10": {
      title: "1024x768 fullscreen leaves a black border around the edges",
      posts: [
        {
          author: "winxp_tinker",
          region: "EN / CA",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 89,
          isStaff: false,
          timestamp: "Nov 17, 2005 — 07:10 PM",
          body: `
            <p>running at 1024x768 60Hz on a CRT monitor and fullscreen centers with a thin black frame around the outside. is the game locked to an internal aspect ratio?</p>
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
          timestamp: "Nov 17, 2005 — 07:55 PM",
          body: `
            <p>Logged as <strong>Bug #079</strong>. The v1.0.4 renderer uses a fixed internal viewport to preserve UI alignment across CRT display modes.</p>
          `,
          sig: "Shenzhen Interactive QA Team — 深圳市互動軟體"
        }
      ]
    },

    "thread-11": {
      title: "Where to buy the v1.0.4 CD-ROM / manual in HK or SZ?",
      posts: [
        {
          author: "阿哲_HK05",
          region: "繁中 / HK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 68,
          isStaff: false,
          timestamp: "Nov 18, 2005 — 01:50 PM",
          body: `
            <p>請問香港旺角這邊有實體光碟版跟說明書嗎？想收一份完整的盒裝留念，順便看有沒有附贈地圖。</p>
          `,
          sig: "快樂谷100%全勤達成中~ ☆ 歡迎加我MSN交流攻略!!"
        },
        {
          author: "沉默的猫_SZ",
          region: "简中 / CN",
          rank: "Closed Beta Tester",
          joined: "Aug 2005",
          postsCount: 138,
          isStaff: false,
          timestamp: "Nov 18, 2005 — 02:18 PM",
          body: `
            <p>深圳这边主要是测试盘和内部刻录批次，正式版流通量很少。建议先用官网客户端下载包就够了。</p>
          `,
          sig: "深圳电信ADSL | Pentium III 1GHz 怀旧机"
        },
        {
          author: "SI_Admin",
          region: "ADMIN / CN",
          rank: "Forum Administrator",
          joined: "Aug 2005",
          postsCount: 310,
          isStaff: true,
          timestamp: "Nov 18, 2005 — 02:40 PM",
          body: `
            <p>Distribution of Happydale Acres v1.0.4 is managed directly through Shenzhen Interactive's official channels. Please avoid unverified third-party discs.</p>
          `,
          sig: "Shenzhen Interactive Administration — 深圳市互動軟體"
        }
      ]
    },

    "thread-12": {
      title: "Mr. Magnus's Town Hall ledger shows dates after Dec 2005?",
      posts: [
        {
          author: "pale_candle_05",
          region: "EN / MY",
          rank: "Archival Lurker",
          joined: "Sep 2005",
          postsCount: 20,
          isStaff: false,
          timestamp: "Nov 18, 2005 — 10:55 PM",
          body: `
            <p>when i inspected the Town Hall notice board text file in the cache, some of the scheduled resident check-ins had dates past December 2005—like it assumes the town stays running indefinitely even after everyone stops logging in.</p>
          `,
          sig: "1514MHz | quiet nights | no reply needed"
        },
        {
          author: "holidaygirl1225",
          region: "EN / US",
          rank: "Resident Member",
          joined: "Sep 2005",
          postsCount: 58,
          isStaff: false,
          timestamp: "Nov 18, 2005 — 11:20 PM",
          body: `
            <p>oh!! i saw a date like that too when i checked the bulletin board in the afternoon... it made me feel a little weird seeing future dates already written down like they were already decided.</p>
          `,
          sig: "<a href=\"holidaygirl1225-blog774.html\" style=\"color:inherit; text-decoration:none;\">1225 ☆ winter lights &amp; cozy mornings</a>"
        },
        {
          author: "winxp_tinker",
          region: "EN / CA",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 89,
          isStaff: false,
          timestamp: "Nov 18, 2005 — 11:39 PM",
          body: `
            <p>probably just hardcoded placeholder strings from when they tested the calendar loop. still creepy though.</p>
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
          timestamp: "Nov 18, 2005 — 11:58 PM",
          body: `
            <p>Logged as <strong>Bug #094</strong>. Calendar rollovers past Q4 2005 use default loop strings in the v1.0.4 build.</p>
            <button class="clue-trigger" data-clue="bug094">[Inspect Ledger_Rollover_094.txt]</button>
          `,
          sig: "Shenzhen Interactive QA Team — 深圳市互動軟體"
        }
      ]
    },

    "thread-13": {
      title: "Lambert's campfire stories—did anyone get the night dialogue?",
      posts: [
        {
          author: "sunflower_tea",
          region: "EN / SG",
          rank: "Senior Tester",
          joined: "Sep 2005",
          postsCount: 113,
          isStaff: false,
          timestamp: "Nov 20, 2005 — 07:45 PM",
          body: `
            <p>i visited Lambert by the campfire around evening and he talked about keeping the lantern lit when the valley gets misty. does he have a second set of lines later at night?</p>
          `,
          sig: "Gardening with Asgore every morning 🌻 | SingNet ADSL"
        },
        {
          author: "小星_Starry",
          region: "繁中 / TW",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 53,
          isStaff: false,
          timestamp: "Nov 20, 2005 — 08:22 PM",
          body: `
            <p>我有遇過一次！火光變暗的時候他講話會比較慢，不過還滿有露營氣氛的～</p>
          `,
          sig: "每天準時上線找羊爸種花～ 🌻"
        }
      ]
    },

    "thread-14": {
      title: "Dummy Core v4 log says 'ECHO_NODE_03' — is that a debug string?",
      posts: [
        {
          author: "kero_99",
          region: "EN / US",
          rank: "Closed Beta Tester",
          joined: "Sep 2005",
          postsCount: 42,
          isStaff: false,
          timestamp: "Nov 21, 2005 — 12:18 AM",
          body: `
            <p>while checking why my window popped back up earlier, i spotted <code>ECHO_NODE_03</code> in a background status line right next to Noelle's spot-the-difference routine. is "Echo" just the internal codename for Dummy Core v4?</p>
          `,
          sig: ".:*~*:._.:*~*:._ WinXP Pro SP2 | Pentium 4 2.4GHz | 512MB DDR _.:*~*:._.:*~*:."
        },
        {
          author: "holidaygirl1225",
          region: "EN / US",
          rank: "Resident Member",
          joined: "Sep 2005",
          postsCount: 58,
          isStaff: false,
          timestamp: "Nov 21, 2005 — 12:41 AM",
          body: `
            <p>wait... node 03 is my spot-the-difference corner?? why would there be an "echo" on it...?</p>
            <p>sorry, that probably sounds silly!! i just don't like the word "echo" when it repeats things you already said...</p>
          `,
          sig: "<a href=\"holidaygirl1225-blog774.html\" style=\"color:inherit; text-decoration:none;\">1225 ☆ winter lights &amp; cozy mornings</a>"
        },
        {
          author: "pale_candle_05",
          region: "EN / MY",
          rank: "Archival Lurker",
          joined: "Sep 2005",
          postsCount: 20,
          isStaff: false,
          timestamp: "Nov 21, 2005 — 01:02 AM",
          body: `
            <p>same registry tree as <code>HKLM\\SOFTWARE\\Arrania\\Echo</code> from Bug #104. whatever "Echo" does, it mirrors state across sessions.</p>
          `,
          sig: "1514MHz | quiet nights | no reply needed"
        },
        {
          author: "SI_Admin",
          region: "ADMIN / CN",
          rank: "Forum Administrator",
          joined: "Aug 2005",
          postsCount: 310,
          isStaff: true,
          timestamp: "Nov 21, 2005 — 01:15 AM",
          body: `
            <p>Logged as <strong>Bug #112</strong>. Internal node identifiers such as <code>ECHO_NODE_03</code> are legacy state-mirroring labels used by Dummy Core v4.</p>
            <button class="clue-trigger" data-clue="bug112">[View Echo_Node_03.trace]</button>
          `,
          sig: "Shenzhen Interactive Administration — 深圳市互動軟體"
        }
      ]
    },

    "thread-15": {
      title: "[ARCHIVE NOTICE] Final v1.0.4 build freeze & board lock",
      posts: [
        {
          author: "SI_Admin",
          region: "ADMIN / CN",
          rank: "Forum Administrator",
          joined: "Aug 2005",
          postsCount: 310,
          isStaff: true,
          timestamp: "Nov 22, 2005 — 05:10 PM",
          body: `
            <p>Attention Happydale Acres community / 快樂谷莊園社群公告：</p>
            <p>Following the finalization of <strong>Happydale Acres v1.0.4</strong>, this forum is transitioning into a permanent read-only archive. All resident records remain synchronized under the current build.</p>
          `,
          sig: "Shenzhen Interactive Administration — 深圳市互動軟體"
        },
        {
          author: "sunflower_tea",
          region: "EN / SG",
          rank: "Senior Tester",
          joined: "Sep 2005",
          postsCount: 113,
          isStaff: false,
          timestamp: "Nov 22, 2005 — 06:00 PM",
          body: `
            <p>thanks for keeping the board up so we can still look back at everyone's notes ^^ see y'all around the valley!</p>
          `,
          sig: "Gardening with Asgore every morning 🌻 | SingNet ADSL"
        }
      ]
    },
    "thread-16": {
      title: "wait... is holidaygirl1225 playing as Noelle or did she join after beta closed??",
      posts: [
        {
          author: "winxp_tinker",
          region: "EN / CA",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 90,
          isStaff: false,
          timestamp: "Nov 21, 2005 — 02:04 AM",
          body: `
            <p>ok maybe i'm just sleep deprived from the 2am window lockup, but has anyone else noticed <strong>holidaygirl1225</strong>'s posts?? she keeps talking about "my spot-the-difference corner" like she's literally standing in Plot #05 next to Noelle ._.</p>
            <p>plus i don't remember seeing her handle on the closed beta roster back in September when Shenzhen Interactive stopped handing out CD-ROM keys. how did you even find this game so late in the test cycle lol</p>
          `,
          sig: "[ Dell Dimension 4600 | SoundMAX Audio | 100% Harmony Streak: BROKEN ]"
        },
        {
          author: "阿哲_HK05",
          region: "繁中 / HK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 69,
          isStaff: false,
          timestamp: "Nov 21, 2005 — 02:19 AM",
          body: `
            <p>對欸！！我前幾天看她在問 Spot the Difference 重置的時候就覺得怪怪的，口氣跟遊戲裡那個穿毛衣的小鹿NPC一模一樣 = =</p>
            <p>而且十一月才進來的新帳號怎麼會有 v1.0.4 的安裝檔？官網下載連結上禮拜不是就撤掉了嗎 orz</p>
          `,
          sig: "快樂谷100%全勤達成中~ ☆ 歡迎加我MSN交流攻略!!"
        },
        {
          author: "pale_candle_05",
          region: "EN / MY",
          rank: "Archival Lurker",
          joined: "Sep 2005",
          postsCount: 21,
          isStaff: false,
          timestamp: "Nov 21, 2005 — 02:37 AM",
          body: `
            <p>check her post timestamps. every single one of them is either right before midnight or right after the <code>ECHO_NODE_05</code> trace fires.</p>
            <p>she didn't download an installer from the front page. something in the mirror pulled her in—or she was already looking for a quiet place where nobody asks questions.</p>
          `,
          sig: "1514MHz | quiet nights | no reply needed"
        },
        {
          author: "holidaygirl1225",
          region: "EN / US",
          rank: "Resident Member",
          joined: "Nov 2005",
          postsCount: 59,
          isStaff: false,
          timestamp: "Nov 21, 2005 — 03:12 AM",
          body: `
            <p>oh!! sorry, i didn't mean to confuse anyone!! i just found an old link while looking for cozy winter games late one night, and the town felt really familiar right away...</p>
            <p>it's really quiet here when everyone else is asleep, so i don't mind staying a little longer ~*</p>
          `,
          sig: "<a href=\"holidaygirl1225-blog774.html\" style=\"color:inherit; text-decoration:none;\">1225 ☆ winter lights &amp; cozy mornings</a>"
        }
      ]
    },
    "thread-17": {
      title: "[GUIDE] How to keep the game from lagging on Pentium III / 256MB RAM?",
      posts: [
        {
          author: "沉默的猫_SZ",
          region: "简中 / CN",
          rank: "Closed Beta Tester",
          joined: "Aug 2005",
          postsCount: 139,
          isStaff: false,
          timestamp: "Nov 11, 2005 — 06:14 PM",
          body: `
            <p>帮还在用老机器跑测试的兄弟们整理一下优化经验：</p>
            <p>1. 桌面壁纸换成纯色，关掉 Windows XP 的 Luna 蓝色主题，切回“Windows 经典”模式，能省下不少内存。<br/>
               2. 后台把 Winamp 的可视化特效关掉，实在卡的话把桌面颜色质量调成 16 位色。<br/>
               3. 平时白天 Dummy Core v4 占用其实很低，基本稳定在 3% 左右——就是每天快到零点的时候硬盘灯会狂闪十几秒，属于正常现象，别强退就行。</p>
          `,
          sig: "深圳电信ADSL | Pentium III 1GHz 怀旧机"
        },
        {
          author: "winxp_tinker",
          region: "EN / CA",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 91,
          isStaff: false,
          timestamp: "Nov 11, 2005 — 07:02 PM",
          body: `
            <p>good list!! turning off desktop shadows and setting the swap file to a fixed 512MB helped a ton on my buddy's old machine too.</p>
            <p>can confirm the midnight disk thrashing though, sounds like my hard drive is writing a whole novel at 11:59 PM lol</p>
          `,
          sig: "[ Dell Dimension 4600 | SoundMAX Audio | 100% Harmony Streak: BROKEN ]"
        },
        {
          author: "kero_99",
          region: "EN / US",
          rank: "Closed Beta Tester",
          joined: "Sep 2005",
          postsCount: 43,
          isStaff: false,
          timestamp: "Nov 11, 2005 — 07:28 PM",
          body: `
            <p>thanks for this! disabling Winamp skins stopped the stuttering during the morning town walk. wish i could turn off that midnight sync lag too though ^^;</p>
          `,
          sig: ".:*~*:._.:*~*:._ WinXP Pro SP2 | Pentium 4 2.4GHz | 512MB DDR _.:*~*:._.:*~*:."
        }
      ]
    },

    "thread-18": {
      title: "Who's your favorite villager to talk to first thing in the morning?",
      posts: [
        {
          author: "clover_field",
          region: "EN / UK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 28,
          isStaff: false,
          timestamp: "Nov 13, 2005 — 11:05 AM",
          body: `
            <p>just a fun thread since everyone's been busy hunting bugs lately ^^ who do you guys always say hi to first when you load in?</p>
            <p>i always run straight past Plot #07 to see CatNap before his morning nap, his sleepy dialogue is honestly the cutest thing in the whole build :3</p>
          `,
          sig: "~* Happydale Acres Plot #07 *~ | IE 6.0"
        },
        {
          author: "小星_Starry",
          region: "繁中 / TW",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 54,
          isStaff: false,
          timestamp: "Nov 13, 2005 — 11:32 AM",
          body: `
            <p>絕對是羊爸跟羊媽呀！！每天早上過去幫他們澆水，羊媽都會說今天天氣很好、記得吃早餐之類的話，聽了心情就超好的～ 🌻</p>
          `,
          sig: "每天準時上線找羊爸種花～ 🌻"
        },
        {
          author: "sunflower_tea",
          region: "EN / SG",
          rank: "Senior Tester",
          joined: "Sep 2005",
          postsCount: 114,
          isStaff: false,
          timestamp: "Nov 13, 2005 — 12:10 PM",
          body: `
            <p>seconding Asgore &amp; Toriel! I basically have a morning loop: water the garden, grab a tea leaf, check the Town Hall board, then wave at everyone along the path ^^</p>
          `,
          sig: "Gardening with Asgore every morning 🌻 | SingNet ADSL"
        },
        {
          author: "holidaygirl1225",
          region: "EN / US",
          rank: "Resident Member",
          joined: "Nov 2005",
          postsCount: 60,
          isStaff: false,
          timestamp: "Nov 13, 2005 — 01:04 PM",
          body: `
            <p>i usually just stand outside Plot #03 for a minute and listen to the music box tune before walking around... everyone always waves right away, which is really nice ~*</p>
          `,
          sig: `<a href="holidaygirl1225-blog774.html" style="color:inherit; text-decoration:none;">1225 ☆ winter lights &amp; cozy mornings</a>`
        }
      ]
    },

    "thread-19": {
      title: "Custom cabin furniture showcase! Post your screenshots (ImageShack/Photobucket)",
      posts: [
        {
          author: "阿哲_HK05",
          region: "繁中 / HK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 70,
          isStaff: false,
          timestamp: "Nov 15, 2005 — 04:22 PM",
          body: `
            <p>壁紙還沒重置之前趕快截了兩張我的小屋！！花了好久才湊齊整套木頭書架跟小檯燈，大家也來曬一下房間吧～</p>
            <p style="font-family:'Courier New', monospace; font-size:11px; color:#666; border:1px dashed #aaa; padding:6px; background:#f4f4f4;">
              [IMG] http://img42.imageshack.us/img42/8810/happydale_cabin05_hk.jpg — Image Unavailable (Host Expired)
            </p>
          `,
          sig: "快樂谷100%全勤達成中~ ☆ 歡迎加我MSN交流攻略!!"
        },
        {
          author: "clover_field",
          region: "EN / UK",
          rank: "Resident Member",
          joined: "Oct 2005",
          postsCount: 29,
          isStaff: false,
          timestamp: "Nov 15, 2005 — 04:49 PM",
          body: `
            <p>aww that wooden bookshelf looks so cozy!! here's mine with the green rug and little windowsill plant ^^</p>
            <p style="font-family:'Courier New', monospace; font-size:11px; color:#666; border:1px dashed #aaa; padding:6px; background:#f4f4f4;">
              [IMG] http://i19.photobucket.com/albums/b204/clover_field/plot07_morning.png — Bandwith Exceeded / File Not Found
            </p>
          `,
          sig: "~* Happydale Acres Plot #07 *~ | IE 6.0"
        },
        {
          author: "sunflower_tea",
          region: "EN / SG",
          rank: "Senior Tester",
          joined: "Sep 2005",
          postsCount: 115,
          isStaff: false,
          timestamp: "Nov 15, 2005 — 05:17 PM",
          body: `
            <p>omg you guys both have way nicer rugs than me :P mine is still the starter cabin layout with three potted sunflowers lined up by the door lol</p>
          `,
          sig: "Gardening with Asgore every morning 🌻 | SingNet ADSL"
        }
      ]
    },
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
"LiturgyRef"="TILL_DEATH_DO_US_PART"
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
    },
    bug094: {
      title: "Ledger_Rollover_094.txt [EXCERPT]",
      html: `
        <pre style="white-space:pre-wrap; font-family:'Courier New', monospace; font-size:11.5px; background:#fff; border:1px solid #999; padding:10px;">
CALENDAR_BOUND: 2005-12-31
POST_BOUND_MODE: INFINITE_CYCLE
NOTE: Attendance checks continue regardless of external host activity.
        </pre>
      `
    },
    bug112: {
      title: "Echo_Node_03.trace [MIRROR]",
      html: `
        <pre style="white-space:pre-wrap; font-family:'Courier New', monospace; font-size:11.5px; background:#fff; border:1px solid #999; padding:10px;">
TARGET: ECHO_NODE_03 (NOELLE_SPOTDIFF)
STATE_MIRROR: ACTIVE
PROMPT_ECHO: "What did you say right before the board reset?"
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

    viewerTitlebar.textContent = `Viewing Thread — ${threadId.toUpperCase()}`;
    activeThreadHeading.textContent = thread.title;
    postsContainer.innerHTML = "";

    thread.posts.forEach((post, index) => {
      const postEl = document.createElement("article");
      postEl.className = "post-box";
      postEl.innerHTML = `
        <div class="post-author-col ${post.isStaff ? "staff" : ""}">
          <div class="author-name">
            <a href="profile.html?user=${encodeURIComponent(post.author)}" style="color:inherit; text-decoration:none;">
            ${post.author}
            </a>
          </div>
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
