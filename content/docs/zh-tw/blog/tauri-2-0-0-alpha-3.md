---
title: Linux 移植版遷移至 webkit2gtk-4.1
date: 2023-02-03
authors: [wusyong]
excerpt: 新的 v2.0 alpha 版本已發布，Linux 移植版迎來新的後端
---

大家好！我們最近剛發布了 [Tauri v2.0.0-alpha3](https://github.com/tauri-apps/tauri/releases/tag/tauri-v2.0.0-alpha.3)。雖然它沒有帶來任何重大功能，但對 Linux 移植版卻有著巨大的影響。
從現在起，我們將在 2.0 中使用 [WebKit2GTK–4.1](https://webkitgtk.org/reference/webkit2gtk/stable/index.html)。

## 這代表什麼？

如果你正在使用 Tauri 1.x 版，則無需擔心。你需要的一切都維持不變。
但如果你正在使用從 `alpha.3` 開始的 Tauri 2.0 alpha 版本，你將需要安裝 API 版本為 4.1 的新 WebKit2GTK 套件。
我們很快就會更新網站上的先決條件。不過，如果你想知道如何安裝該版本，以下是來自 [wry](https://github.com/tauri-apps/wry#linux) 的一些說明：

```bash
# On Arch Linux / Manjaro:
sudo pacman -S webkit2gtk-4.1
# On Debian / Ubuntu:
sudo apt install libwebkit2gtk-4.1-dev
# On Fedora:
sudo dnf install webkit2gtk4.1-devel
```

## 這會對我的程式碼造成破壞性變更嗎？

4.0 版與 4.1 版之間的主要差異在於 soup 函式庫。WebKit2GTK-4.0 使用 soup2，而 WebKit2GTK-4.1 使用 soup3。
因此，如果你沒有使用任何 soup2 專屬的 API，你的應用程式應該能繼續正常運作。

這項變更背後的原因是，我們的目標是加入 flatpak 支援，但 [Gnome runtime](https://docs.flatpak.org/en/latest/available-runtimes.html#gnome) 使用的是 webkit2gtk-4.1。
此外，還有一些細微的錯誤，例如[這個](https://github.com/tauri-apps/wry/issues/717)，只會在 soup2 中發生，而升級到 soup3 就能修復它們。

## 我們還應該預期哪些其他破壞性變更？

主要的一項將是 MSRV。隨著 Tauri v2.0.0-alpha.3 的發布，MSRV 已提升至 1.64。我們未來也會更新 windows-rs。
這個 Rust 版本應該能滿足最新版 windows-rs 的需求。
我們確實計畫在 2.0 之後隨著次要版本更新 MSRV。這可以減輕在更新相依套件時必須固守某個固定 Rust 版本所帶來的摩擦。
