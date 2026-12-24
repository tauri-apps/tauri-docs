---
title: Isolation 模式
i18nReady: true
---

Isolation 模式是一種在前端傳送的 Tauri API 訊息到達 Tauri 核心之前加以攔截與修改的方法，全部使用 JavaScript。Isolation 模式注入的安全 JavaScript 程式碼稱為 Isolation 應用程式。

## 為什麼

Isolation 模式的目的是提供一種機制，讓開發者能協助保護其應用程式，免受前端對 Tauri 核心的不必要或惡意呼叫。Isolation 模式的需求源自前端執行不受信任內容所帶來的威脅，這是具有許多相依性的應用程式的常見情況。應用程式可能面臨的許多威脅來源清單，請參閱[安全性：威脅模型]。

上述威脅模型中，Isolation 模式設計時考慮的最大威脅是開發威脅。不僅許多前端建置時期工具由數十個（或數百個）往往深層巢狀的相依性組成，複雜的應用程式也可能有大量（同樣往往深層巢狀）被打包到最終輸出中的相依性。

## 何時使用

Tauri 強烈建議在任何能使用 Isolation 模式時都使用它。因為 Isolation 應用程式攔截來自前端的_**所有**_訊息，它_總是_可以使用。

Tauri 也強烈建議，每當你使用外部 Tauri API 時，都應鎖定你的應用程式。作為開發者，你可以運用安全的 Isolation 應用程式，嘗試驗證 IPC 輸入，確保它們在某些預期參數範圍內。例如，你可能想檢查讀取或寫入檔案的呼叫是否試圖存取你的應用程式預期位置之外的路徑。另一個例子是確保 Tauri API HTTP fetch 呼叫只將 Origin 標頭設為你的應用程式預期的值。

話雖如此，它攔截來自前端的_**所有**_訊息，因此它甚至能與 [事件]等永遠開啟的 API 一起運作。由於某些事件可能導致你自己的 Rust 程式碼執行動作，同樣的驗證技術也可以用於它們。

## 如何運作

Isolation 模式的核心是在你的前端與 Tauri 核心之間注入一個安全應用程式，以攔截與修改傳入的 IPC 訊息。它利用 `<iframe>` 的沙盒功能，在主要前端應用程式旁安全地執行 JavaScript。Tauri 在載入頁面時強制執行 Isolation 模式，迫使所有對 Tauri 核心的 IPC 呼叫改為先透過沙盒化的 Isolation 應用程式路由。一旦訊息準備好傳遞給 Tauri 核心，它會使用瀏覽器的 [SubtleCrypto] 實作加密，並傳回主要前端應用程式。到達那裡後，它會直接傳遞給 Tauri 核心，在那裡被解密並如常讀取。

為了確保有人無法手動讀取你的應用程式特定版本的金鑰，並用它在訊息加密後修改訊息，每次執行你的應用程式時都會產生新金鑰。

### IPC 訊息的大致步驟

為了更容易理解，以下是使用 Isolation 模式傳送至 Tauri 核心時，IPC 訊息將經歷的大致步驟的有序清單：

1. Tauri 的 IPC 處理常式接收訊息
2. IPC 處理常式 -> Isolation 應用程式
3. `[sandbox]` Isolation 應用程式 hook 執行，並可能修改訊息
4. `[sandbox]` 訊息使用執行階段產生的金鑰以 AES-GCM 加密
5. `[encrypted]` Isolation 應用程式 -> IPC 處理常式
6. `[encrypted]` IPC 處理常式 -> Tauri 核心

_注意：箭頭（->）表示訊息傳遞。_

### 效能影響

因為訊息加密確實會發生，與 [Brownfield 模式]相比會有額外的額外負荷，即使安全的 Isolation 應用程式什麼都不做。除了對效能敏感的應用程式（它們可能有一組精心維護且小型的相依性，以保持足夠的效能）之外，大多數應用程式不應注意到加密／解密 IPC 訊息的執行階段成本，因為它們相對較小，且 AES-GCM 相對快速。如果你不熟悉 AES-GCM，在此脈絡中相關的只有：它是 [SubtleCrypto] 中包含的唯一已驗證模式演算法，而且你可能每天都在底層使用它與 [TLS][transport_layer_security] 一起運作。

每次啟動 Tauri 應用程式時，也會產生一次密碼學安全的金鑰。如果系統已經有足夠的熵能立即回傳足夠的隨機數，這通常不會被注意到，而這在桌面環境中極為常見。如果在無頭環境中執行以進行某種[使用 WebDriver 的整合測試]，你可能想安裝某種熵產生服務，例如 `haveged`，如果你的作業系統沒有包含的話。<sup>Linux 5.6（2020 年 3 月）現在包含使用推測執行的熵產生。</sup>

### 限制

Isolation 模式有一些因平台不一致而產生的限制。最重要的限制是 Windows 上沙盒化 `<iframes>` 內外部檔案無法正確載入。因此，我們在建置時期實作了一個簡單的指令碼內嵌步驟，將相對於 Isolation 應用程式的指令碼內容取出並內嵌注入。這意味著典型的打包或簡單包含檔案（如 `<script src="index.js"></script>`）仍然能正常運作，但 ES Modules 等較新的機制將_無法_成功載入。

## 建議

因為 Isolation 應用程式的目的是防範開發威脅，我們強烈建議讓你的 Isolation 應用程式盡可能簡單。你不僅應努力讓 Isolation 應用程式的相依性保持最少，也應考慮讓它所需的建置步驟保持最少。這能讓你不必擔心在前端應用程式之上，針對 Isolation 應用程式的供應鏈攻擊。

## 建立 Isolation 應用程式

在這個範例中，我們將製作一個小型的 hello-world 風格 Isolation 應用程式，並將它連接到一個假想的現有 Tauri 應用程式。它不會驗證通過它的訊息，只會將內容印到 WebView 主控台。

就本範例而言，讓我們假設我們與 `tauri.conf.json` 在同一個目錄中。現有的 Tauri 應用程式將其 `frontendDist` 設為 `../dist`。

`../dist-isolation/index.html`：

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Isolation Secure Script</title>
  </head>
  <body>
    <script src="index.js"></script>
  </body>
</html>
```

`../dist-isolation/index.js`：

```javascript
window.__TAURI_ISOLATION_HOOK__ = (payload) => {
  // let's not verify or modify anything, just print the content from the hook
  console.log('hook', payload);
  return payload;
};
```

現在，我們需要做的就是設定我們的 `tauri.conf.json` [設定](#設定)以使用 Isolation 模式，就已從 [Brownfield 模式]引導到 Isolation 模式。

## 設定

讓我們假設我們的主要前端 `frontendDist` 設為 `../dist`。我們也將 Isolation 應用程式輸出到 `../dist-isolation`。

```json
{
  "build": {
    "frontendDist": "../dist"
  },
  "app": {
    "security": {
      "pattern": {
        "use": "isolation",
        "options": {
          "dir": "../dist-isolation"
        }
      }
    }
  }
}
```

[transport_layer_security]: https://en.wikipedia.org/wiki/Transport_Layer_Security
[安全性：威脅模型]: /zh-tw/security/lifecycle/
[事件]: /zh-tw/reference/javascript/api/namespaceevent/
[subtlecrypto]: https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto
[Brownfield 模式]: /zh-tw/concept/inter-process-communication/brownfield/
[使用 WebDriver 的整合測試]: /zh-tw/develop/tests/webdriver/
