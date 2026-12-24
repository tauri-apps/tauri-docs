---
title: Tauri 2.0 的發展藍圖
date: 2023-09-07
authors: [lorenzolewis]
excerpt: 'Tauri 1.0 於 2022 年 6 月發布，推出了一套應用程式工具組，讓開發者能使用 HTML、CSS 與 JavaScript，並結合 Rust 的安全性與效能來打造應用程式。'
---

![主視覺圖片](./roadmap-to-tauri-2-0/header.png)

Tauri 1.0 於 [2022 年 6 月發布](/zh-tw/blog/tauri-1-0/)，推出了一套應用程式工具組，讓開發者能使用 HTML、CSS 與 JavaScript，並結合 Rust 的安全性與效能來打造應用程式。Tauri 在重新定義並提出這個問題上扮演了關鍵角色：「什麼是應用程式？」

1.0 版推出時支援 Linux、macOS 與 Windows，並已透過新功能、開發體驗（DX）改善與 bug 修復持續更新，來到現在可用的 [Tauri 1.4](/zh-tw/blog/tauri-1-4/)。

但有一個問題，Tauri Working Group 一再被問到。我們親切地稱它為「Mobile when?!?」（行動版什麼時候來？！？），今天我們想勾勒出邁向 Tauri 2.0 的前路，並回答這個問題。

## Tauri 2.0 是什麼？

本質上，Tauri 的 2.0 版就是「行動裝置更新」（The Mobile Update）。但 2.0 遠不只是行動裝置而已。以下是將包含的幾項功能：

- **強大的外掛**：許多 Tauri API 已改為使用 Tauri 外掛系統。這讓我們能使 Tauri 程式碼更模組化、更容易維護，同時也讓外掛系統更強大，使開發者能打造自己的外掛。
- **外掛的 Swift 與 Kotlin 繫結**：現在你可以用 Swift 與 Kotlin 撰寫平台專屬的程式碼。Tauri 自 1.0 版以來就提供了 Rust 與 JavaScript 程式碼之間的橋接。有了 Tauri 2.0，外掛開發者將能用 Swift 與 Kotlin 撰寫程式碼，以便與他們所開發的系統更緊密地整合。
- **支援 iOS 與 Android**：你將能打造 Tauri 應用程式，並在 iOS 與 Android 上執行它們。

<!-- TODO: Did I phrase all of the above correctly? Anything else that we want added in? -->

我們已經看到開發者用 Tauri 2.0 的預發布版本做出驚人的成果，我們很興奮能邁向穩定版，讓每個人都能使用它。

## 邁向 Tauri 2.0 穩定版之路

目前，我們正處於 2.0 alpha 階段。以下是邁向 Tauri 2.0 穩定版的 3 個關鍵里程碑：

1. [Beta](#beta)
2. [Release Candidate](#release-candidate)
3. [Stable](#stable)

以下是 Tauri Working Group 正在推動的、每個里程碑中的步驟。

### Beta

要進入 beta 階段，Tauri 2.0 必須功能完整且運作正常，沒有已知的重大問題。這表示 Tauri Working Group 對公開的 Tauri API 感到滿意，並且不預期會有任何破壞性變更（儘管隨著我們收到社群回饋，這仍有可能發生）。

一旦我們進入 beta，我們就會鎖定程式碼庫，並進入稽核階段。此後將不再以任何新功能為 Tauri 2.0 的目標。

安全性對 Tauri 非常重要。我們與外部稽核人員合作審查 Tauri 程式碼，讓它對 Tauri 開發者及其使用者盡可能安全。Tauri 1.0 也採取了類似的做法，與 Radically Open Security 合作（[Tauri 1.0 安全稽核報告](https://github.com/tauri-apps/tauri/blob/dev/audits/Radically_Open_Security-v1-report.pdf)）。

關於 2.0 安全稽核的更多細節將在未來公布。

### Release Candidate

一旦所有稽核發現的問題都解決，我們就會進入發布候選（release candidate）階段。在這個階段，我們會請 Tauri 社群試用看看、檢查是否有任何 bug，並提供回饋，為穩定版發布做準備。

RC 階段將有時間限制，讓早期採用者能協助我們發現痛點與容易解決的問題。這也將包括一場文件衝刺（documentation sprint），以便讓我們所知道的與我們所呈現的一致。更多細節將在我們更接近發布候選階段時分享。

### Stable

Tauri 2.0 將正式發布，並普遍提供給每個人打造驚人的成果。我們也將繼續修復 bug 並發布更新，遵循我們目前發布修補程式與次要更新的做法。

### 我們目前的進度

在邁向穩定版發布的過程中，有許多環節同時進行。兩個主要部分是安全稽核的發現與修復，以及社群的回饋與調整。這兩部分都極為重要，我們希望能確保能優先處理它們，同時不犧牲 Tauri 的安全性與品質。

由於這些優先事項，我們尚未為 Tauri 2.0 穩定版發布訂下硬性的時間表。我們有內部目標在努力達成，以保持進度，但我們希望能確保保持彈性以配合回饋。

我們目前能分享的是，我們大致以 2024 年初發布 Tauri 2.0 穩定版為目標。我們正在全力推進，以盡快進入 beta 階段。

隨著我們朝 Tauri 2.0 邁進，我們一定會與社群分享最新消息。掌握最新資訊的主要方式，是留意 Tauri 依序經過 beta、發布候選，最後到穩定階段的各次發布。你也可以關注 [Twitter](https://twitter.com/TauriApps)、[Mastodon](https://fosstodon.org/@TauriApps) 與 [Discord](https://discord.com/invite/tauri)。

## 參與其中

在我們努力邁向 Tauri 2.0 穩定版的同時，社群有很多方式可以參與。參與與回饋越多，Tauri 2.0 對每個人就會越好。以下是幾種參與方式：

- 測試 Tauri 的預發布版本，並透過 Discord 與 GitHub issue 提供回饋。
- 在 https://v2.tauri.app 貢獻文件與翻譯。
- 在 Tauri 社群中協助他人，在 Discord 與 GitHub issue 中支援他人，並為出現的重大問題提供回饋。
- 開始規劃圍繞 Tauri 2.0 的內容（不過我們建議至少等到 2.0 beta）。如果你想在影片、部落格、課程等內容想法上合作，請在 Discord 上聯絡 Tauri Working Group。

---

我們希望這能提供一些透明度，讓大家了解我們目前在哪裡、要往哪裡去，以及你可以如何協助我們達成目標。透過[加入我們的 Discord](https://discord.com/invite/tauri) 以及[加入這篇文章的 GitHub Discussion](https://github.com/tauri-apps/tauri-docs/discussions/1522)，給我們你的回饋吧。祝開發愉快！
