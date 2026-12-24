---
title: 實驗性的 Tauri Verso 整合
date: 2025-03-17
authors: [tony]
excerpt: 首次一窺與 Verso 的整合，Verso 是以 Servo 為基礎的瀏覽器
---

## Verso 是什麼？

首先，`Verso` 是什麼？[`Verso`](https://github.com/versotile-org/verso) 是以 [`Servo`](https://servo.org/) 為基礎的瀏覽器，Servo 是以 Rust 撰寫的網頁瀏覽器呈現引擎

## 為什麼使用 Verso，而不是直接使用 Servo？

我相信有相當多人曾考慮使用 Servo，卻被複雜的 API 嚇退而放棄，坦白說我就是其中之一，所以打造 Verso webview 的目標，是讓它夠容易理解與使用，讓人們真的開始嘗試並使用它

與其他瀏覽器相比，Servo 本身設計得相對容易嵌入，但 API 仍然太過低階，使用起來相當令人卻步，你可以看看使用 Winit 執行 Servo 的最小範例（注意，這甚至還不是一個功能完整的範例）：https://github.com/servo/servo/blob/8d39d7706aee50971e848a5e31fc6bfd7ef552c1/components/servo/examples/winit_minimal.rs

與之相比，Verso 的 API 看起來像這樣，使用起來容易且符合人體工學得多

```rust
use std::env::current_exe;
use std::thread::sleep;
use std::time::Duration;
use url::Url;
use verso::VersoBuilder;

fn main() {
    let versoview_path = current_exe().unwrap().parent().unwrap().join("versoview");
    let controller = VersoBuilder::new()
        .with_panel(true)
        .maximized(true)
        .build(versoview_path, Url::parse("https://example.com").unwrap());
    loop {
        sleep(Duration::MAX);
    }
}
```

> https://github.com/versotile-org/verso/blob/2e853d4f3f4cb88274daa211b7a2eb3bd1517115/verso/src/main.rs

這並不是說 Servo 的 API 不好，因為他們需要支援多得多的使用情境，而我們只是需要用它來以 Tauri 打造應用程式

## `tauri-runtime-verso`

那麼，讓我們來談談與 Tauri 的整合！

這次我們選擇透過一個新的自訂執行階段 [`tauri-runtime-verso`](https://github.com/versotile-org/tauri-runtime-verso) 來整合 Verso 與 Tauri，這與我們的預設執行階段 `tauri-runtime-wry` 類似。

透過這種做法，你可以輕鬆替換執行階段，並像平常一樣使用 Tauri：

```rust
use tauri_runtime_verso::{
    INVOKE_SYSTEM_SCRIPTS, VersoRuntime, set_verso_path, set_verso_resource_directory,
};

fn main() {
    // You need to set this to the path of the versoview executable
    // before creating any of the webview windows
    set_verso_path("../verso/target/debug/versoview");
    // Set this to verso/servo's resources directory before creating any of the webview windows
    // this is optional but recommended, this directory will include very important things
    // like user agent stylesheet
    set_verso_resource_directory("../verso/resources");
    tauri::Builder::<VersoRuntime>::new()
        // Make sure to do this or some of the commands will not work
        .invoke_system(INVOKE_SYSTEM_SCRIPTS.to_owned())
        .run(tauri::generate_context!())
        .unwrap();
}
```

請注意，它目前還不像 Tauri 在正式環境中使用的現行後端那樣功能豐富、強大，但它仍然具備許多功能，我們也已在 https://github.com/versotile-org/tauri-runtime-verso/tree/main/examples/api 打造了一個展示它的範例

<video controls src="/assets/blog/verso-integration/dev-show-case.mp4" title="Verso integration show case"></video>

#### 你可以從影片中看到的功能：

- 我們擁有 `tauri-cli` 提供的全部功能
- 我們正在使用現代框架，在這個例子中是 [`React`](https://react.dev/)
- 我們有官方的 log 與 opener 外掛，它們的運作方式與你使用其他後端搭配 Tauri 時完全相同
- 視窗功能可以運作，包括大小、位置、最大化、最小化、關閉……
- [`Vite`](https://vitejs.dev/) 的 css 熱重新載入（hot reload）也能運作
- `data-tauri-drag-region` 屬性也能運作

## 未來工作

目前 Verso 與 `tauri-runtime-verso` 仍在積極開發中，所以我們需要邊走邊看，但我們確實已規劃好接下來要做的事情

### 預先建置的 Verso 執行檔

發布一個易於使用的預先建置 Verso 執行檔，協助人們更快、更容易上手，因為目前你需要自行編譯 Verso 才能開始

另外，如果可能的話，作為長期目標，我們希望有一個常青（evergreen）的共用 Verso，類似 Windows 上的 WebView2，你把它放在系統上，它會自動更新自己，並在多個應用程式之間共用，這樣你就不必把瀏覽器一起打包進你的應用程式，從而大幅縮小套件大小

### 支援更多視窗與 webview 功能

我們目前只支援 Tauri 功能的一小部分，我們希望擴大支援範圍，納入更多功能，目前已規劃支援視窗裝飾（window decorations）、視窗標題與透明度

### 不使用暫存檔案的初始化指令碼

目前 Servo 只能接受一個 userscript 目錄，在文件開始時執行，這還算可以，但就 Tauri 的使用情境而言，我們希望以程式方式做到這件事，不需借助檔案，因為那可能導致留下我們從未清理的暫存檔案

我們有一個 [PR](https://github.com/servo/servo/pull/35388) 幾天前剛合併進 Servo，我們應該只需要先在 Verso 中使用它，然後再用於 `tarui-runtime-verso`，所以這即將推出！

### Verso 執行階段獨有的自訂功能

Tauri 在很大程度上是基於底層 webview 函式庫的假設所打造的，所以目前幾乎沒有辦法使用許多 Verso 特有的功能，例如設定 verso 執行檔路徑與資源目錄是透過全域變數完成的，這並不真正適用於視窗專屬功能（例如設定圓角），所以我們希望接下來新增對這方面的支援

## 感謝

最後，我們要感謝 [NLNet](https://nlnet.nl/) 透過補助金在財務上支援這個專案，讓它成為可能！
