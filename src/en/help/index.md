# Phira FAQ Self-Help Documentation

::::: tip Heads up
If you find it hard to follow or want to save time, you can use [Deepwiki](https://deepwiki.com/Bizarre-Team/Phira-Doc) and ask the AI directly in your preferred language.
:::::

This is the *Phira FAQ Self-Help Documentation* written by Phira support volunteers. Before playing Phira, please carefully read and agree to the official [Terms of Service](https://phira.moe/terms-of-use) and [Privacy Policy](https://phira.moe/privacy-policy).

::::: danger MUST-READ FOR NEW PLAYERS!!!
- If you are a new Phira player coming from video platforms, or if this is your first time playing a falling-note music game, we strongly recommend that you first [go to Google Play to download Phigros](https://play.google.com/store/apps/details?id=com.PigeonGames.Phigros) to get familiar with the gameplay!
- Phira is a community game built on the gameplay of [Phigros](https://play.google.com/store/apps/details?id=com.PigeonGames.Phigros)[+phigros]. **Its main audience is high-level players of Phigros or other rhythm games[+rhythm-game], and it has no tutorial.** It is extremely unfriendly to newcomers, and a bad experience will only ruin your mood. If you are genuinely interested, we still strongly recommend that you [play Phigros](https://play.google.com/store/apps/details?id=com.PigeonGames.Phigros) first before coming here!
:::::

::::: details Click to view what's new in v0.8.3 (2026.11.05):
- New features & improvements:
  - Personal page: added an entry to log in via the website
  - Settings → Debug: added log export, making it easier to attach logs when reporting issues
  - Resource pack page now supports exporting resource packs
  - Offset adjustment screen: added automatic latency analysis
  - Charts can now be imported and chart detail pages opened via external links
  - Multiplayer server addresses can now omit the port
- Platform compatibility:
  - 好游快爆: email login no longer requires binding a 好游快爆 account
- Fixes:
  - Judgment sync: fixed judgment timing drifting out of sync with the music after pause/resume
  - Login state: fixed access tokens not refreshing properly after expiry, and a crash when opening the personal page after login expiry
  - Chart rendering: fixed incorrect scaling of custom judgment line textures when there is no zoom event
  - Video playback: improved video frame updates; fixed a memory leak when decoding video audio
  - iOS: fixed a crash when opening charts that contain video
  - Other: various UI-related fixes
- Localization:
  - Fixed and supplemented translations for multiple languages
:::::

## Before you start

1. A device that can play the game[+device-req].
2. A personal email address.
3. An AI.

## Downloads

### Download for Android

1. Sources in mainland China:
   - [好游快爆](https://www.3839.com/a/154061.htm)[+official-authorized]
   - [Konmai Academy](https://616.sb/?app=org.flos.phira)
   - [Dmocken's Phira download site](https://phira.dmocken.top)[+third-party]
   Just download the latest version.
2. International source:
   - [GitHub](https://github.com/TeamFlos/phira/releases)
3. If you see installation errors such as "device not supported", "CPU incompatible", or an installation failure prompt, try installing the **32-bit version**.

### Download for iOS

::::: danger On iOS 14.5 and below, **tapping an input field may crash the game**. Please be aware!
:::::
1. Apple accounts outside mainland China can search for and download Phira from the [App Store](https://apps.apple.com/us/app/phira/id6447435864)[+recommended].
2. Install by sideloading an IPA. Package download links:
   [Official GitHub](https://github.com/F-Unction/phira_ipa/releases)[+overseas-source], [Dmocken's Phira download site](https://phira.dmocken.top)[+third-party-cn]
3. On iOS, sideloading via IPA requires a computer, or jailbreak tools such as TrollStore. [See the tutorial](https://zhuanlan.zhihu.com/p/11349191286).
4. If you see an "Untrusted Enterprise Developer" prompt, go to Settings → General → VPN & Device Management and trust the developer. If you are prompted to "enable Developer Mode", turn on "Developer Mode" in Settings first.

### Download for HarmonyOS

- Native HarmonyOS is not available on App Gallery yet.
- If you need a **sideloading guide for .app files**, see: [HarmonyOS HAP Sideloading Guide](/en/help/harmony-sideload).

## Account

### Registration / Login

- Starting from **v0.8.0**, Phira downloaded via [好游快爆](https://www.3839.com/a/154061.htm) supports one-click login without email verification.
- Starting from **v0.8.3**, email login no longer requires binding a 好游快爆 account; you can log in with your email directly.
- Email registration/login steps:
  1. Go to [QQ Mail (recommended)](http://mail.qq.com/) or [NetEase Mail](https://email.163.com/) to register an email address.[+qq-email]
  2. Go to the in-game registration page or the [official website](https://phira.moe/register), and enter your email address, username, and the password you want to set.
  3. After agreeing to the [Terms of Service](https://phira.moe/terms-of-use) and [Privacy Policy](https://phira.moe/privacy-policy), an account activation email will be sent to your inbox. Follow the link in the email to activate your account. **If you do not receive the email, remember to check your spam folder in case it was blocked. If it is still missing, we suggest trying again after 20 minutes!**
  4. Once activated, you can log in to Phira and enjoy online services.

### About the [Terms of Service](https://phira.moe/terms-of-use) and [Privacy Policy](https://phira.moe/privacy-policy)

- The [Terms of Service](https://phira.moe/terms-of-use) and [Privacy Policy](https://phira.moe/privacy-policy) are things you must understand and agree to. If you do not agree, Phira has the right to refuse to provide services to you.
- After you read the [Terms of Service](https://phira.moe/terms-of-use) and [Privacy Policy](https://phira.moe/privacy-policy), the pop-up will close automatically, which by default means you have finished reading and agree to the contents of the terms.

### About 好游快爆 account binding

- Starting from **v0.8.3**, email login no longer requires binding a 好游快爆 account; you can log in with your email directly. Bind a 好游快爆 account if you want one-click login via 好游快爆.
- In v0.8.0 to v0.8.2, logging into Phira (the [好游快爆 version](https://www.3839.com/a/154061.htm)) still required binding a 好游快爆 account before you could play normally.

::::: details How to switch the bound 好游快爆 account:
- In-game:
  1. Tap the avatar in the top-right corner
  2. Tap `Unbind 好游快爆`, which will log you out
  3. Use `好游快爆 one-click login` to log in with the new 好游快爆 account
  4. Tap the avatar in the top-right corner -> Migrate old account
  5. Enter the email address of the old account, and a transfer email will be sent to your inbox
  6. Open your email, verify through the email, and once it passes, the switch is done
- Official website:
  1. Go to the official website [https://phira.moe](https://phira.moe)
  2. Log in with your email and password
  3. Tap the avatar in the top-right corner -> Settings -> Security -> 好游快爆 account -> Unbind to unbind the 好游快爆 account
  4. Re-enter the game and log in with your email
  5. Authorize the 好游快爆 login and you are done
:::::

### Account registration and password issues

- After registering, check your email promptly; a verification email will arrive. If it does not, check your spam folder or refresh.
- If an invitation link shows "Invalid activation code" within 10 minutes of receiving it, it may be a system bug. In that case, try logging in to Phira with the account and password you registered.
- To change your password, go to [Reset password](https://phira.5wyxi.com/reset-password). After clicking the link and entering your email, a password-reset link will be sent to your inbox; open it to change the password. A blank screen after entering your email is a known bug. If you do not receive the reset link within 5 minutes, try submitting the reset request again.

### How to delete your account

- You can currently submit an account deletion request in `In-game -> top-right avatar -> Delete account`; after you submit the request, the dev team will manually delete the account data.
- To cancel a deletion request, log in on the [official website](https://phira.moe) or in the game, and you can cancel the request.
- The in-game personal page provides a "Log in on the website" entry, letting you go straight to website login and account management.

### Data export and backup

- The server only keeps **scores of online charts** and **account information**. It does not store imported charts, chart files downloaded from the library, or imported resource packs.
- To back up your data or switch devices, export these yourself:
  - **Charts**: long-press a chart in the chart list to enter multi-select, then tap Export in the top-right corner.
  - **Resource packs**: open the Resource Packs page and tap Export in the top-right corner.

## Online services & multiplayer

### Online service issues

- If chart loading or downloading fails, check whether the app is the latest version[+version-check]. If it is already the latest version, then it is a server issue, or your access is being restricted due to frequent requests; it will recover after a while.
- If chart scores cannot be uploaded and you see: `! Still uploading score`, it means the server's network condition is poor at the moment. If you do not care about the score, we suggest playing in offline mode.

::::: details Charts fail to download or download slowly? Click to view:
- Check whether the network is working
- Try canceling and downloading again
- Wait an hour and come back
- Switch network environment
- Turn on insecure mode in the game and restart the game
- Turn on airplane mode, or restart the device
- Switch network carrier
- Use a network proxy tool
- Wait for the server to recover access
:::::

### Multiplayer service issues

- The official Phira multiplayer server (mp2.phira.cn:12345) is currently unavailable.
- There is a third-party monitoring site that collects multiplayer game server addresses: [Visit the monitoring site](https://phira.dmocken.top/status).
- Multiplayer server addresses support SRV records, so the port can be omitted; the connection still works without specifying a port.
- We support and recommend self-hosting a private server[+mp-server] for multiplayer. See the [official GitHub](https://github.com/TeamFlos/phira-mp).
- If you want ready-to-use compiled server files, go to: [Multiplayer game server](https://phira.dmocken.top/mulity?name=%E5%A4%9C%E6%B0%8F%E6%A2%A6%E6%83%B3%E5%AE%B6#mulity-download).

::::: details Multiplayer server setup guides
- [Setting up a Phira multiplayer server on Android (Termux)](/en/mp_build_guide/Termux)
- [Setting up a Phira multiplayer server on Windows](/en/mp_build_guide/Windows)
- [Linux server deployment guide](/en/mp_build_guide/Linux)

Or... try other languages?

- [Other Language](/mp_build_guide/#other-dev-languages)
:::::

## Gameplay & content

### Reasons a play is not counted

- If you see: `This play does not count`, it means the score was judged invalid by the system due to local settings or actions and will not be counted or uploaded. Check the following items one by one; in most cases you can locate the cause:
  1. **MOD enabled[+mod]**: including but not limited to modified judgment, auto-play, invincibility, and other cheating features; the system will directly disqualify the score.
     - **Check**: open the affected chart, tap the wrench icon in the top-right corner, and see whether any MOD is enabled.
  2. **Keyboard mode enabled[+non-touch]**: when playing with a keyboard or other non-touch input devices, the score will not be counted.
     - **Check**: return to the Phira home screen, tap Settings in the bottom-right corner, go to "Charts", scroll down, and check whether the `Play with keyboard` switch is on.
  3. **Offline mode enabled**: in offline mode, scores cannot be uploaded to the server, so they are not counted in the rankings.
     - **Check**: return to the Phira home screen, tap `Settings → General` in the bottom-right corner, and check whether `Offline mode` is enabled.
  4. **Speed-change enabled**: after enabling speed change in Settings, the score of that play will not be counted.
     - **Check**: return to the Phira home screen, tap `Settings → Charts → Speed` in the bottom-right corner, and check whether it is the default value `1.00`.

### About RKS[+rks]

- Phira's RKS mechanism is similar to the ptt mechanism in early Arcaea; RKS can go up or down.
- Currently only **some listed charts** can increase RKS.
- A chart must first pass normal review, then the uploader applies for listing; the listing review is voted on by reviewers, and only after 4 votes pass is the chart marked as stable and ranked. Only from this step do scores count toward RKS.

### Resource pack issues

::::: danger
- Note! In v0.7.1, importing the wrong thing will clear your skins! This is a known bug; please try <u>updating to v0.8.0 or above</u> to play.
:::::
- Download resource packs[+resource-pack]:
  1. From kevin2106: [prprbako](https://prprbako.kevin2106.top/)[+special-network]
  2. QQ Channel [Phira Resource Pack Making & Sharing](https://pd.qq.com/s/blwfryimz)
- Import resource packs:
  1. iOS: TestFlight installs can import directly; Phira installed via IPA[+self-signed] will, on many devices / with high probability, fail to import files[+import-fail].
  2. Android:
     - In-game: for skin packs: Home -> Resource Packs -> the plus on the left; for charts: Play -> the plus in the top-right
     - Outside the game: choose `Phira` as the opening method for chart files; choose `Phira (Resource Pack)` for skin packs
     - If you see a purple title bar and a white screen, try opening the zip in your file manager using the Phira (Resource Pack) method
     - Or a tutorial from 好游快爆: [Click here](https://bbs.3839.com/thread-8888625.htm)

::::: warning Warning!
The copyright of the *Phigros Official Resource Pack* belongs to Pigeon Games. Phira does not own the right to use it and has stopped providing it. Please also respect copyright and do not redistribute it.
:::::

### Custom chart issues

- If you want to find custom charts[+custom-chart] for a specific song, the fastest way is to search on Bilibili and download them under the chart author's guidance;
- When browsing charts on the official website, you can import a chart directly into Phira, or open its detail page via a chart link.
- Uploading custom charts: before uploading a chart, please make sure you have carefully and fully read, understood, and agreed to all terms and contents of the [Phira Chart Upload Guidelines](https://docs.qq.com/doc/DU2dUaEt5WnFJV2Zh) and the [Phira Review Criteria Details](https://pd.qq.com/s/3ad4tpwrz)[+charter]! In addition, **all of Phigros's exclusive songs, original artwork, charts, and enhanced charts based on official charts[+copyright] are prohibited from being uploaded; violators may have their accounts banned.**
- For non-exclusive songs, do not use original artwork when uploading; just make sure your chart design differs from the official chart and it may be uploaded. For other questions, the chart upload guidelines have detailed descriptions.

## Device & input

### Touch drop issues on devices

- iOS: Enable Guided Access.
- Android: Put the app into the system's built-in game space, or turn off all multi-finger gestures and other assistive features.
- General: Turn off aggressive optimization and enable low graphics quality; an overheated device causes CPU throttling and hurts performance; a dirty screen also affects touch. If touch drops persist[+touch-drop], check whether the screen supports multi-touch.

### Latency adjustment (audio/visual desync)

- If judgment feels out of sync with the music while playing, open the chart and tap the "⋯" menu in the top-right corner → "Adjust Delay".
- The screen supports **automatic latency analysis**: follow the on-screen instructions to measure and get a suggested delay automatically.

## Feedback

### Game issue feedback (ticket system)

- In-game bugs and other issues can be submitted through the [issue feedback ticket system](https://phira.moe/my/issues), and the dev team will follow up.
- Submitting a ticket requires logging in to a Phira account first.
- Before submitting, export a log via Settings → Debug → Export Logs and attach it to the ticket so the dev team can diagnose the issue.

## Phira's official contact channels

For issues with this documentation, contact @Dmocken in the [Phira official](https://pd.qq.com/s/ezgv3q71g) QQ channel, or submit feedback at [Feedback](https://phira.dmocken.top/report).

- Game feedback channel: [Click here](https://phira.moe/my/issues)
- Email feedback channel: `contact@phira.cn`
- QQ groups[+no-dup-group]:
  - 好游快爆 official group 1: `576660653`
  - 好游快爆 official group 2: `370532960`
  - ~~Official group 1: `688798221` (full)~~
  - ~~Official group 2: `738179721` (full)~~
  - ~~Official group 3: `874761842` (full)~~
  - Official group 4: `685895528` (give it a try, it might not be full)
- QQ channel name: Phira
  - Invite link: [https://pd.qq.com/s/ezgv3q71g](https://pd.qq.com/s/ezgv3q71g)
  - Channel ID: `r48aeajexth`
  - Password: `游戏内容全部免费`
- Telegram: [Phira](https://t.me/phira_official)
- Discord: [Phira Official](https://discord.gg/9fH8UA9DgR)
- Bilibili official account: [Phira Official](https://space.bilibili.com/3493259571628094)
- Official website: [https://phira.moe](https://phira.moe)

## Questionnaire

::::: tip Help us improve this documentation
If you find this document helpful, or if you would like us to add something, please fill in the questionnaire to let us know:
👉 [Click to fill in the questionnaire](https://k0klmjupxf3.feishu.cn/share/base/form/shrcn7EDUXFDeH49zFInWrLoZ8e)
:::::

<!--
  The following is the annotation definition area, which only covers game/gameplay-related terms.
  The same label can have multiple definitions; the popover will show them as separate entries in order.
-->

[+phigros]: A falling-note rhythm game of the same type as Phira, developed by Pigeon Games. Phira's gameplay, chart system, and judgment rules all come from it.
[+rhythm-game]: Short for rhythm game. Phira is a "falling-note" game, meaning notes fall from above toward the judgment line and are hit when they reach it.
[+rks]: RKS: Phira's overall player rating, which quantifies your performance on listed charts into a single number.
[+rks]: Arcaea and ptt: another falling-note rhythm game and its overall rating (Potential); the RKS mechanism is modeled after it.
[+rks]: Listing and rankings: after a chart passes review it officially enters the online chart library; only scores from listed charts that count toward RKS enter the rankings.
[+rks]: Normal review: the first review a chart goes through after being uploaded to the online library.
[+rks]: Reviewer: community reviewers who vote on chart listings; only after 4 votes pass is the chart marked as listed.
[+mod]: MOD (modification): a third-party module that changes game behavior. Using any MOD in Phira disqualifies the current play's score.
[+mod]: Judgment: the system's ruling on whether each note was hit. "Modified judgment" means tampering with this ruling.
[+mp-server]: Private server: a multiplayer server set up by players themselves, not relying on the official server.
[+mp-server]: Server: the program that creates rooms and syncs scores during multiplayer; here it refers to community-compiled versions.
[+touch-drop]: Touch drop: when a finger is pressed on the screen but the device does not register the touch, causing missed notes or broken hold notes.
[+touch-drop]: Common causes: the in-game "aggressive optimization" and low graphics settings; device overheating causing CPU throttling; a dirty screen or a screen that does not support multi-touch.
[+resource-pack]: Resource pack: divided into charts and skins; a set of resources imported as zip/pez, no need to unzip.
[+resource-pack]: Skin pack: a resource pack that only changes the game interface's appearance.
[+custom-chart]: Custom chart: a chart made by a player and not officially published.
[+charter]: Charter: a player who makes charts, that is, the "chart author".
[+copyright]: Exclusive song: a song whose copyright is exclusively held by Phigros (or its rights holder) and which other works are not allowed to use.
[+copyright]: Artwork: the cover illustration of a song, usually with independent copyright.
[+copyright]: Official chart: a chart made by the official side (Phigros), as opposed to player-made custom charts. "Enhanced official charts" refer to versions rewritten on top of them, which are likewise prohibited from being uploaded.
[+device-req]: For Android, at least Android 7 is recommended for using online services; for Apple devices, at least iOS 12.
[+official-authorized]: 好游快爆 is an officially authorized download channel for Phira.
[+third-party]: A third-party download site, not an official channel.
[+recommended]: Apple accounts outside mainland China can download directly; recommended as the first choice.
[+overseas-source]: This download source is located overseas; access from mainland China may be slow or require a special network environment.
[+third-party-cn]: A third-party download site located in mainland China.
[+qq-email]: If you have a QQ account, you can directly use "QQnumber@qq.com" to register for Phira without registering another email.
[+version-check]: You can see the current version number in the top-left corner of the game's home screen.
[+non-touch]: Non-touch input, i.e. playing with a keyboard or other external devices.
[+special-network]: If it is inaccessible, a special network environment is required.
[+self-signed]: Self-signed, i.e. an IPA package you sign and install yourself.
[+import-fail]: For example: importing local charts / resource packs, etc. will all fail.
[+no-dup-group]: Please do not join the group repeatedly~
