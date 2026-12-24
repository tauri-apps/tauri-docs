---
title: Tauri 1.0 正式發布
date: 2022-06-19
authors: [nothingismagick]
excerpt: 經過 9 個月的 beta 測試與 4 個月的候選版本（release candidate）階段，Tauri 1.0 版現已推出！
---

![Tauri 1.0 發布主視覺圖片](./tauri_1_0_images/header.png)

經過 9 個月的 beta 測試與 4 個月的候選版本（release candidate）階段，[Tauri 1.0 版現已推出！](https://github.com/tauri-apps/tauri)

## Tauri 是什麼？

Tauri 是一套應用程式建構工具包，讓你能使用網頁技術，為所有主流桌面作業系統打造軟體。核心函式庫已由我們以 Rust 撰寫完成，而使用者介面則幾乎可以使用任何前端框架來撰寫。它包含一組可選用且支援 tree-shaking 的 JavaScript API，讓你能輕鬆存取底層系統；一個具備程式碼簽署與成品驗證功能的桌面執行檔打包工具；一個能讓使用者保持在最新版本的安全更新程式；一套功能豐富的外掛系統；以及對通知、應用程式系統匣等作業系統層級整合的支援。

Tauri 既容易使用，也容易擴充。對於剛接觸 Rust 程式語言的人來說，Tauri 提供了一個舒適的學習環境，會隨著你一起成長。安裝好 Rust 之後，建立你的第一個應用程式只需要執行 [`create-tauri-app`](https://github.com/tauri-apps/create-tauri-app)。但你完全不需要使用 Node.js，如果你偏好留在 100% Rust 的安全與舒適之中，也可以這樣做。

請參閱我們的[快速入門指南](https://tauri.app/zh-tw/v1/guides/getting-started/setup/)，開始使用 Tauri 進行開發。

## Tauri 的理念

我們為重視安全、尊重隱私且具有環境意識的軟體工程社群打造了 Tauri。

### 安全

整個專案已由[獨立第三方進行了橫向與縱向稽核](https://github.com/tauri-apps/tauri/blob/dev/audits/Radically_Open_Security-v1-report.pdf)，而且我們對核心的更新維持非常嚴格的態度。我們希望你能有信心，相信主要版本既安全又好用。

<figure>

![印製的連帽衫](./tauri_1_0_images/hoodie.jpg)

<figcaption>
  <i>連帽衫由 jprovost 提供</i>
</figcaption>

</figure>

### 隱私

Tauri 讓你能打造不需要網頁伺服器的「[本地優先](https://twitter.com/schickling/status/1537134435702714368?cxt=HHwWgMClwYHo_9QqAAAA)」應用程式，讓你的使用者不必與大型科技公司分享他們的資料。使用本地資料庫與以 Rust 為基礎的密碼學，從來沒有這麼容易過。

<figure>

![Johannes Schickling 於 Worker Conf 2022（照片由 @TejasKumar 提供）](./tauri_1_0_images/worker_conf_2022.png)

<figcaption>
  <i>
    Johannes Schickling 於 Worker Conf 2022（照片由{' '}
    <a href="https://twitter.com/TejasKumar_">@TejasKumar 透過 Twitter 提供</a>）
  </i>
</figcaption>

</figure>

### 環境

你所製作的應用程式[輕量且效能出色](https://tauri.app/zh-tw/v1/reference/benchmarks)，能減少電力、儲存空間以及整體自然資源的消耗。每省下一個位元組，就有一片樹葉得以生長。

為了說明這一點，我們彙整了一些關於你的應用程式大小對生態影響的數字。如你所見，即使只是大小上的小幅增加，也會對環境造成沉重的影響！

<figure>

| 應用程式大小 | 單位時間（100Mb/s） | 下載次數 | 傳輸量 | 總時間（100Mb/s） | 用電量（kWh） | 產生的 CO2（kg） | 所需樹木 🌳 |
| -------- | ------------------- | ---------- | ------- | -------------------- | --------------------- | ----------------- | --------------- |
| 3 MB     | 240 毫秒    | 1,000      | 3 GB    | 24 分鐘           | 0.3                   | 0.18              | 1               |
| 3 MB     | 240 毫秒    | 100,000    | 300 GB  | 1.7 天             | 30                    | 18                | 1               |
| 3 MB     | 240 毫秒    | 10,000,000 | 30 TB   | 167 天             | 3,000                 | 1,800             | 11              |
| 200 MB   | 16 秒          | 1,000      | 200 GB  | 4.45 小時          | 20                    | 12                | 1               |
| 200 MB   | 16 秒          | 100,000    | 20 TB   | 18.5 天            | 2,000                 | 1,200             | 7               |
| 200 MB   | 16 秒          | 10,000,000 | 2 PB    | 5 年              | 200,000               | 120,000           | 720             |
| 600 MB   | 48 秒          | 1,000      | 0.6 TB  | 13 小時             | 60                    | 36                | 1               |
| 600 MB   | 48 秒          | 100,000    | 60 TB   | 54.2 天            | 6,000                 | 3,600             | 22              |
| 600 MB   | 48 秒          | 10,000,000 | 6 PB    | 14.8 年            | 600,000               | 360,000           | 2,160           |

<figcaption>

_傳輸 1 GB 資訊估計需要 0.1kWh，相當於 0.06 公斤的 CO2。(https://www.emergeinteractive.com/insights/detail/does-irresponsible-web-development-contribute-to-global-warming/)_

_雖然碳吸收能力可能有所不同，但一般認為一棵樹每年可儲存約 167 公斤的 CO2，或者說 6 棵成熟的樹每年可儲存 1 公噸的 CO2 (https://climate.selectra.com/en/news/co2-tree)_

</figcaption>
</figure>

### 社群

我們知道開源軟體是促進平等與協作的一種方式，這也是為什麼我們將[程式碼的所有權交給 Commons Conservancy](https://dracc.commonsconservancy.org/0035/)。你可以放心，知道這個程式碼庫永遠不會被抽走地毯（rug-pulled），也不會被鎖在 open-core 的付費功能門檻之後。我們相信開放協作，以及為所有人提供安全的空間。我們有一個開放的工作小組，任何有能力的貢獻者都可以參與。而且我們愛你們所有人。❤️

## 各界讚譽

以下是人們對 Tauri 的一些評價：

<div class="container">
<div class="row">
<div class="col col--2">

![Spacedrive 標誌](./tauri_1_0_images/spacedrive_logo_dark.png)

</div>
<div class="col col--10">

_「Spacedrive 必須在所有平台上都讓人感覺像原生應用，同時還要輕量、能即時啟動，而且使用起來極為快速。過去這在使用網頁式使用者介面時根本不可能做到——直到現在，多虧了 Tauri。」_
**- Jamie Pine**，[Spacedrive](https://www.spacedrive.com) 創辦人

</div>
</div>
<br />
<div class="row">
<div class="col col--2">

![Prism 標誌](./tauri_1_0_images/prisma_logo_dark.svg)

</div>
<div class="col col--10">

_「Tauri 有潛力開啟新一代的桌面軟體，讓使用者感覺像原生應用，但建構起來卻像網頁應用程式一樣容易。」_

**- Johannes Schickling**，[Prisma](https://www.prisma.io) 創辦人

</div>
</div>
<br />
<div class="row">
<div class="col col--2">

![OSSC 標誌](./tauri_1_0_images/ossc_logo_dark.png)

</div>
<div class="col col--10">

_「Tauri 有望將網際網路上臃腫且耗用大量記憶體的應用程式所造成的災難性負面環境成本降低好幾個數量級。由此可能產生的任何粗略貨幣價值估算，都很容易達到數千億美元的成本節省——在我們這個本地運算與儲存資源被嚴重低度利用的現代尤其如此。」_

**- Joseph Jacks**，[OSS Capital](https://oss.capital) 創辦人 / GP

</div>
</div>
<br />
<div class="row">
<div class="col col--2">

![Padloc 標誌](./tauri_1_0_images/padloc_logo_dark.svg)

</div>
<div class="col col--10">

_「憑藉其以安全為核心的設計與低記憶體佔用，Tauri 正是我們一直等待的 Electron 替代方案。Tauri 讓我們能使用同樣深受我們喜愛的網頁技術，打造出更安全、效能更好的桌面應用程式。感謝團隊的出色工作！_
_P.S.：迫不及待想看到行動裝置支援！」_

**- Martin Kleinschrodt**，[Padloc](https://padloc.app/) 創辦人

</div>
</div>
</div>

## 意見回饋

你可以造訪我們的程式碼庫、提交錯誤報告、提出功能請求，或加入 [GitHub](https://github.com/tauri-apps/tauri) 上的討論。人們用 Tauri 製作了許多東西，而造訪 GitHub 上的 [awesome-tauri 儲存庫](https://github.com/tauri-apps/awesome-tauri) 是探索與分享的好地方。如果你需要支援，或只是想閒聊，你可以[加入我們的 Discord 伺服器](https://discord.gg/tauri)。

Tauri 是 GitHub 上所有程式語言中排名前 200 的專案之一。

<figure>

![github](./tauri_1_0_images/github_stars_dark.png)

</figure>

人們喜歡在橘色網站上討論 Tauri 的優點與缺點：

<figure>

![hackernews](./tauri_1_0_images/hackernews.jpg)

</figure>

Tauri 在 [2021 年版 State of JS](https://2021.stateofjs.com/en-US/libraries/mobile-desktop) 中一登場就名列榜首：

<a href="https://2021.stateofjs.com/en-US/libraries/mobile-desktop">

</a>
<figure>

![State of JS 2021](./tauri_1_0_images/state_of_js.png)

</figure>

大公司的工程師似乎正關注著 Tauri，考慮將它用於未來的專案。

<figure>

![hackernews](./tauri_1_0_images/ossinsight.jpg)

<figcaption>

[OSS Insight](https://api.ossinsight.io/share/e0a8c3f4-a28f-48ac-b541-7b19fe08975b)

</figcaption>
</figure>

## 接下來呢？

在 1.0 版發布後不久，團隊已經將目光投向 Tauri 的下一步。除了持續改進我們的說明文件之外，我們也正在著手進行：

- iOS 與 Android 的行動裝置支援
- 替代渲染器
- IPC 強化，以改善除錯體驗
- 執行期外掛
- 支援其他語言的額外綁定

我們也從社群中獲得靈感，了解哪些功能正在被使用，以及哪些新功能能讓他們開發出更令人驚艷的應用程式。你的意見回饋對 Tauri 未來的創新至關重要！

## 感謝

特別感謝所有自願付出寶貴時間、讓 Tauri 變得如此出色的貢獻者，以及所有慷慨捐助、讓 Tauri 得以實現（並資助了我們大部分稽核費用！）的贊助者！

業界巨頭的支持對於維持營運真的很有幫助。以下是按字母順序排列的名單：

- [Cloudflare](https://www.cloudflare.com/) 贊助無限制的 workers，供開源更新服務使用（即將推出）
- [DigitalOcean](https://www.digitalocean.com/) 免費提供運行我們的機器人與搜尋的 droplets
- [GitHub](https://github.com) 提供額外的 CI 分鐘數
- [Netlify](https://www.netlify.com/) 為我們的網站提供託管
- [NLNET](https://nlnet.nl/) 透過補助金在財務上支持 Tauri 的開發
- [PACKT](https://www.packtpub.com/) 將出版我們的書籍

以下是幾位我們想特別感謝的知名貢獻者：

| GitHub 個人檔案    | 貢獻                                                                                     | 儲存庫                              |
| :---------------- | :----------------------------------------------------------------------------------------------- | :-------------------------------------- |
| @malyn            | 修復 http 串流                                                                                | `wry`                                   |
| @wravery          | windows-rs 支援、webview2-rs                                                                  | `tao`, `wry`                            |
| @liushuyu         | 為 webkit2gtk 新增 headers 功能                                                              | `wry`                                   |
| @emirror-de       | 系統匣支援                                                                              | `tao`                                   |
| @lorenzolewis     | tauri.app 更新                                                                                | `tauri-docs`                            |
| @probablykasper   | 支援更多快捷鍵、重構說明文件                                        | `tao`, `tauri-docs`                     |
| @grbd             | 新增將 tauri 用作 C++ DLL 的範例                                                       | `tauri`                                 |
| @youngsing        | 新增 macOS vibrancy                                                                             | `tauri-plugin-vibrancy`                 |
| @lemarier         | 更新程式、選單、系統匣、iOS、剪貼簿 api、bytes-stream 等等                               | `wry`, `tao`, `tauri`                   |
| @JonasKruckenberg | Tauri 外掛升級與說明文件全面翻修                                                 | `tauri-plugin-*`, `tauri-docs`          |
| @ImmaZoni         | macOS 與 Windows 的程式碼簽署指南                                                        | `tauri-docs`                            |
| @chippers         | Isolation pattern、shell scope、編譯期程式碼生成，以及其他幾項安全功能 | `tauri`                                 |
| @fabianlars       | 社群支援、AppImage 修復、程式碼審查                                                   | 所有儲存庫，主要為 `tauri`, `tauri-docs` |
| @amrbashir        | TAO 與 WRY 的功能與修復，整體的作業系統專家                                                  | `tao`, `wry`                            |
| @wusyong          | TAO 與 WRY 的創辦人與研究員                                                               | `tao`, `wry`                            |
| @nklayman         | 自訂通訊協定                                                                                  | `tauri`                                 |

---

最後，我們想重點介紹一小部分 Tauri 核心貢獻者的留言：

**[Amr Bashir](https://github.com/amrbashir)**

你最興奮的功能是什麼？

> 我們為視窗提供的自訂功能，不過那是因為那是我主要參與的工作。我也很期待 Tauri 將如何改變一些人的思維，幫助他們預設就打造出安全的應用程式。

你在 Tauri 最自豪的時刻／貢獻是什麼？

> 大概是當我移除了大約 20 行程式碼，改成只用 3 行的時候。那兩段程式碼都是我寫的，所以感覺特別，因為那顯示了身為開發者的我成長了多少。

**[Chip Reed](https://github.com/chippers)**

你最興奮的功能是什麼？

> 安裝 CLI 時不需要使用 `--locked`。

你在 Tauri 最自豪的時刻／貢獻是什麼？

> 打造 Isolation Pattern

**[Didrik Nordström](https://github.com/betamos/)**

你最興奮的功能是什麼？

> 檔案拖放。

你在 Tauri 最自豪的時刻／貢獻是什麼？

> 品質／穩定性：追蹤並修復了一個 segmentation fault：https://github.com/h4llow3En/mac-notification-sys/pull/40

**[Fabian-Lars](https://github.com/FabianLars)**

你最興奮的功能是什麼？

> 「全部」算是一個有效的答案嗎？

你在 Tauri 最自豪的時刻／貢獻是什麼？

> 嗯，大概是當我被邀請加入團隊的時候。一次又一次又一次地修復 AppImage 則緊追在後……

**[Jonas Kruckenberg](https://github.com/JonasKruckenberg)**

你最興奮的功能是什麼？

> 自動更新程式相當出色，但外掛對我來說非常珍貴，絕對是 Tauri 最有前景的功能！

你在 Tauri 最自豪的時刻／貢獻是什麼？

> 管理 tauri-awesome 儲存庫。看到這麼多陌生人用你一直在做的工作、也為這份工作打造出很酷的東西。那是一種非常棒的感覺。

**[Kasper Henningsen](https://github.com/probablykasper)**

是什麼啟發你加入 Tauri？

> 我當時正在製作幾個 Tauri 應用程式，然後發現了一些我想要著手實現的功能／改進。

**[Laegel](https://github.com/laegel)**

你最興奮的功能是什麼？

> 這聽起來可能有點傻，但我喜歡自訂東西，所以能幾乎任意打造我們的視窗外觀真的很棒。

你在 Tauri 最自豪的時刻／貢獻是什麼？

> 創建了我們今天所知的 Tauri 說明文件的基礎，並試著提供清晰易懂的說明文件。

**[lemarier](https://github.com/lemarier)**

你最興奮的功能是什麼？

> 幾乎所有一切，把 Tauri 從概念驗證帶到穩定的狀態是一個巨大的里程碑。

你在 Tauri 最自豪的時刻／貢獻是什麼？

> TAO 以及所有底層功能（選單、系統匣等等）、效能基準測試，以及 iOS 的概念驗證。

**[Lorenzo Lewis](https://github.com/lorenzolewis)**

你最興奮的功能是什麼？

> 整體的資源效率。我們都經歷過機器上跑著好幾個「原生」網頁應用程式，結果整台機器慢到幾乎停擺的情況。我已經準備好迎接那些小巧的打包大小了！

你在 Tauri 最自豪的時刻／貢獻是什麼？

> 整個 tauri.app 網站。當我加入時它已經處於很好的狀態，但我知道我能幫助它提升到下一個層次。即使是為側邊欄挑選標題這樣的事情，經過所有討論也可能花上很長時間，但到了最後，我們集思廣益後總能得到最好的成果。

**[Lucas Nogueira](https://github.com/lucasfernog)**

你最興奮的功能是什麼？

> 外掛！

發布完成後，你現在最興奮的是什麼？

> 行動裝置，以及即將推出的 egui 整合

**[Noah Klayman](https://github.com/nklayman)**

你最興奮的功能是什麼？

> 自動更新程式。要把那麼複雜的東西做對真的很難，而 Tauri 做得非常出色。

你在 Tauri 最自豪的時刻／貢獻是什麼？

> 讓基於自訂通訊協定的資源載入器成功運作，尤其是在 Windows 上。

**secdude**

你最興奮的功能是什麼？

> 預設的功能條件式編譯。

你在 Tauri 最自豪的時刻／貢獻是什麼？

> :shrug: 大概是 v1 吧

**[Wu Yu-Wei](https://github.com/wusyong)**

你最興奮的功能是什麼？

> 我想是自動更新程式。內建的 OTA 功能感覺相當方便。

你在 Tauri 最自豪的時刻／貢獻是什麼？

> 發布了 wry crate，特別是在這個 commit 中：https://github.com/tauri-apps/wry/commit/722e1212a4795f5f81638667cbd31bc53a5d27ed
