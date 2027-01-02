---
title: Tauri 理念
i18nReady: true
---

Tauri 是一套工具組，幫助開發者使用幾乎任何現有的前端框架，為主要桌面平台打造應用程式。核心以 Rust 建構，CLI 則運用 Node.js，使 Tauri 成為打造與維護優質應用程式的一種真正多語言（polyglot）方法。

<iframe
    style="width: 100%; aspect-ratio: 16/9;"
    src="https://www.youtube-nocookie.com/embed/UxTJeEbZX-0?si=mwQUzXb6mmCg7aom"
    title="YouTube 影片播放器"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
></iframe>

## 安全優先

在今日的世界，每一個誠實的威脅模型都假設使用者的裝置已經遭到入侵。這讓應用程式開發者處於複雜的境地，因為如果裝置已經面臨風險，軟體又怎能被信任？

縱深防禦（defense in depth）是我們採取的方法。我們希望你能採取一切可能的預防措施，將你暴露給攻擊者的攻擊面降到最低。Tauri 讓你選擇要交付哪些 API 端點、是否要在應用程式中內建 localhost 伺服器，甚至會在執行時期隨機化功能控制代碼（handle）。這些及其他技術構成了一個安全的基準，賦予你與你的使用者力量。

減緩攻擊者的速度、讓靜態攻擊變得極其困難，並將系統彼此隔離，就是我們的目標。而如果你來自 Electron 生態系——請放心——Tauri 預設只交付二進位檔案，而不是 ASAR 檔案。

透過選擇以安全為指導力量來打造 Tauri，我們給你一切機會採取主動的安全態勢。

## 多語言，而非孤島

大多數當代框架使用單一語言典範，因此被困在知識與慣用法的泡泡中。這對某些利基應用程式或許行得通，但也會助長某種部落主義。

這可以從 React、Angular 與 Vue 開發社群各自聚集在自己的技術堆疊上看出，最終幾乎沒有產生跨界交流。

同樣的情況也出現在 Rust 對 Node 對 C++ 的戰場上，強硬派各自堅持立場，拒絕跨社群合作。

今日，Tauri 使用 Rust 作為後端——但在不久的將來，其他後端如 Go、Nim、Python、C# 等也將成為可能。這是因為我們維護著 [webview](https://github.com/webview) 組織的官方 Rust 綁定，並計劃讓你依需求更換後端。由於我們的 API 可以用任何具備 C 互通能力的語言實作，完全相容只差一個 PR。

## 誠實的開放原始碼

沒有社群，這一切都毫無意義。今日的軟體社群是了不起的地方，人們在那裡互相幫助、打造出色的事物——開放原始碼是其中非常重要的一部分。

開放原始碼對不同的人有不同的意義，但大多數人都會同意，它的作用是支持自由。當軟體不尊重你的權利時，它可能會顯得不公平，並可能以不道德的方式運作而危及你的自由。

這就是為什麼我們自豪於 FLOSS 倡議者可以用 Tauri 打造「可認證」為開放原始碼的應用程式，並能被納入 FSF 認可的 GNU/Linux 發行版中。

## 未來

Tauri 的未來取決於你的參與與貢獻。試用它、提出 issue、加入工作小組或捐款——每一份貢獻都很重要。無論如何，請務必與我們聯絡！！！
