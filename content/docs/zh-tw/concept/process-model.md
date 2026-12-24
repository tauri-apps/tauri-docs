---
title: 處理程序模型
sidebar:
  order: 0
i18nReady: true
---

Tauri 採用類似 Electron 或許多現代網頁瀏覽器的多處理程序架構。本指南探討這項設計選擇背後的原因，以及它為何是撰寫安全應用程式的關鍵。

## 為什麼要使用多個處理程序？

在 GUI 應用程式的早期，常見的做法是使用單一處理程序來執行運算、繪製介面並回應使用者輸入。如你所能猜到的，這意味著長時間、高成本的運算會讓使用者介面沒有回應，或者更糟的是，一個應用程式元件的故障會讓整個應用程式當掉。

很明顯，我們需要更具韌性的架構，應用程式開始在不同處理程序中執行不同元件。這能更好地利用現代多核心 CPU，並打造安全得多的應用程式。一個元件當掉不再影響整個系統，因為元件被隔離在不同處理程序上。如果一個處理程序進入無效狀態，我們可以輕鬆重新啟動它。

我們也可以透過只發給每個處理程序最低限度的權限——剛好足以讓它們完成工作——來限制潛在漏洞的影響範圍。這種模式稱為[最小權限原則]，你在現實生活中隨處可見。如果你請園丁來修剪樹籬，你會給他們花園的鑰匙。你**不會**給他們你家的鑰匙；他們為什麼需要存取那裡？同樣的概念也適用於電腦程式。我們給它們的存取權越少，它們被入侵時能造成的危害就越小。

## 核心處理程序

每個 Tauri 應用程式都有一個核心處理程序，它是應用程式的進入點，也是唯一能完整存取作業系統的元件。

核心的主要職責是利用該存取權來建立與協調應用程式視窗、系統匣選單或通知。Tauri 實作了必要的跨平台抽象，讓這件事變得容易。它也透過核心處理程序路由所有[程序間通訊]，讓你能在一個中央位置攔截、篩選與操控 IPC 訊息。

核心處理程序也應該負責管理全域狀態，例如設定或資料庫連線。這讓你能輕鬆在視窗之間同步狀態，並保護你對業務敏感的資料，不被前端窺探。

我們選擇 Rust 來實作 Tauri，是因為它的[所有權]概念
在保留優異效能的同時保證記憶體安全。

<figure>

```d2 sketch pad=50
direction: right

Core: {
  shape: diamond
}

"Events & Commands 1": {
  WebView1: WebView
}

"Events & Commands 2": {
  WebView2: WebView
}

"Events & Commands 3": {
  WebView3: WebView
}

Core -> "Events & Commands 1"{style.animated: true}
Core -> "Events & Commands 2"{style.animated: true}
Core -> "Events & Commands 3"{style.animated: true}

"Events & Commands 1" -> WebView1{style.animated: true}
"Events & Commands 2" -> WebView2{style.animated: true}
"Events & Commands 3" -> WebView3{style.animated: true}
```

<figcaption>Tauri 處理程序模型的簡化圖示。單一核心處理程序管理一個或多個 WebView 處理程序。</figcaption>
</figure>

## WebView 處理程序

核心處理程序本身不呈現實際的使用者介面（UI）；它啟動 WebView 處理程序，運用作業系統提供的 WebView 程式庫。WebView 是一個類似瀏覽器的環境，執行你的 HTML、CSS 與 JavaScript。

這意味著你在傳統網頁開發中使用的大多數技術與工具，都可以用來建立 Tauri 應用程式。例如，許多 Tauri 範例是使用 [Svelte] 前端框架與 [Vite] 打包工具撰寫的。

安全性最佳實務也同樣適用；例如，你必須始終清理使用者輸入，絕不在前端處理秘密，並理想地將盡可能多的業務邏輯延後到核心處理程序，以保持攻擊面小。

與其他類似解決方案不同，WebView 程式庫**不**包含在你的最終執行檔中，而是在執行階段動態連結[^1]。這讓你的應用程式_顯著_更小，但也意味著你需要留意平台差異，就像傳統網頁開發一樣。

[^1]:
    目前，Tauri 在 Windows 上使用 [Microsoft Edge WebView2]，在
    macOS 上使用 [WKWebView]，在 Linux 上使用 [webkitgtk]。

[最小權限原則]: https://en.wikipedia.org/wiki/Principle_of_least_privilege
[程序間通訊]: /zh-tw/concept/inter-process-communication/
[所有權]: https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html
[microsoft edge webview2]: https://docs.microsoft.com/en-us/microsoft-edge/webview2/
[wkwebview]: https://developer.apple.com/documentation/webkit/wkwebview
[webkitgtk]: https://webkitgtk.org
[svelte]: https://svelte.dev/
[vite]: https://vitejs.dev/
