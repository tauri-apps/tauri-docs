---
title: Tauri v2 Beta 版本發布公告
date: 2024-02-02
authors: [lucasfernog]
excerpt: Tauri v2 已準備好邁向穩定版的下一步！2.0.0-beta.0 已發布。
---

![Hero Image](./tauri_2_0_0_alpha_0/header.png)

Tauri v2 的開發已進行了[一年多](/zh-tw/blog/tauri-mobile-alpha/)，現在已準備好邁向穩定版的下一步！我們剛發布了 [Tauri v2.0.0-beta.0](https://github.com/tauri-apps/tauri/releases/tag/tauri-v2.0.0-beta.0)，這代表著我們[路線圖](/zh-tw/blog/roadmap-to-tauri-2-0/#beta)中的一個重要里程碑。

v2 版本為 Tauri 帶來了行動裝置支援，同時也帶來了社群所要求的多項新功能。讓我們來高層次地概覽主要變更：

## 行動裝置

開發桌面與行動應用程式從未如此簡單。既然我們現在支援 Android 與 iOS，Tauri v2 在跨平台開發方面做出了重大的宣示。你可以帶著現有的桌面實作，無縫地將其移植到行動裝置，並能存取原生 API，以及 Tauri CLI 出色的開發者體驗。

## 權限

v1 的 allowlist 是保護你的前端不存取不必要 API 的好工具，但其設定不夠細緻，且缺乏多視窗支援。2.0.0-beta.0 版本包含了一種基於存取控制清單（Access Control List）的新指令存取方式。現在可以為特定視窗甚至遠端 URL 允許指令並定義範圍（scope）。

## 新功能

v2 包含許多 Tauri 社群最常要求的功能：

### 全新改版的 IPC

v1 的行程間通訊（Inter-Process Communication，IPC）負責在 Rust 與 JavaScript 層之間傳遞訊息，它使用非常原始的 webview 介面，迫使我們將所有訊息序列化為字串，且傳遞回應的速度非常慢。新的 v2 IPC 使用自訂通訊協定，在功能與效能上都更類似 webview 處理一般以 HTTP 為基礎的通訊方式，詳情請參閱 [pull request](https://github.com/tauri-apps/tauri/pull/7170#issuecomment-1583279023)。

此外，還有一個新的 channel API，讓你可以快速地從 Rust 將資料傳送到你的前端。

### 多 webview

Tauri 現在支援在單一視窗中加入多個 webview。這也是一個備受期待的[功能請求](https://github.com/tauri-apps/tauri/issues/2709)。
請注意，這仍是一個未完成的功能，隱藏在 `unstable` Cargo 功能旗標之後，同時我們正與社群一起審查 API 設計。

### 選單與系統匣圖示 JavaScript API

以前你只能透過 Rust 程式碼設定視窗選單與系統匣圖示。現在你也可以在 JavaScript 端進行設定，這要容易得多！我們也加入了專門用於管理 macOS 應用程式選單的 API。

### 右鍵選單

最受[要求的功能](https://github.com/tauri-apps/tauri/issues/4338)之一是原生右鍵選單。現在它終於推出了，同時提供 Rust 與 JavaScript API，並由 [muda](https://github.com/tauri-apps/muda) 驅動。

### 視窗 API

已實作多個新的視窗 API，讓你的應用程式更具可設定性。

### 行動 API

v2 版本預設附帶一些行動原生 API 支援。目前支援通知、對話方塊、NFC、條碼讀取、生物辨識驗證、剪貼簿與深層連結（deep link）。穩定版發布後不久將加入更多 API。

## 稽核

我們目前正在接受稽核，以確保 v2 是安全的，就像我們為 v1 穩定版所做的一樣。

## 穩定性

API 尚未穩定，但預計不會有重大變更。一旦稽核完成且變更都完成，我們將晉升為 Release Candidate，並在不久之後推出 v2 穩定版。敬請期待！
