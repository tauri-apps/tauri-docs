---
title: create-tauri-app 第 3 版發布
date: 2023-03-01
authors: [amrbashir]
excerpt: create-tauri-app 第 3 版正式發布，支援 Tauri 的 alpha 版本、行動裝置專案，並改善了開發體驗（DX）
image: ./create-tauri-app-version-3-released/header.jpg
---

![主視覺圖片](./create-tauri-app-version-3-released/header.jpg)

[create-tauri-app](https://github.com/tauri-apps/create-tauri-app) 的新主要版本已經發布。這個版本新增了對 Tauri 2.0 alpha 版本的支援、初始化 iOS 與 Android 專案的能力，並移除了一些較少使用的範本，讓專案更容易維護。

## Tauri 2.0 Alpha 與行動裝置支援

[Tauri 2.0 的第一個 alpha 版本在將近 3 個月前發布](https://tauri.app/blog/2022/12/09/tauri-mobile-alpha)，帶來了 Android 與 iOS 的初步行動裝置支援。過去並沒有簡單的方法可以建立新專案，來測試 alpha 版本的變更或行動裝置支援。不過，現在不一樣了！

從 [create-tauri-app](https://github.com/tauri-apps/create-tauri-app) 第 3 版開始，你現在可以傳入 `--beta` 旗標，它就會建立一個使用 `tauri@2.0.0-beta` 的應用程式。加上 `--beta` 旗標時，它會自動詢問你是否要加入行動裝置支援。你也可以使用 `--mobile` 旗標，自動讓它相容行動裝置。

開始使用：

```bash
# pnpm
pnpm create tauri-app --alpha

# yarn
yarn create tauri-app --alpha

# npm
npm create tauri-app -- --alpha

# Cargo
cargo install create-tauri-app --locked
cargo create-tauri-app --alpha

# Bash
sh <(curl https://create.tauri.app/sh) --alpha

# Powershell
$env:CTA_ARGS="--alpha";iwr -useb https://create.tauri.app/ps | iex
```

## 提示問題的改善

在 create-tauri-app 第 2 版中，我們也著重於改善提示問題的流程與體驗。

過去第二個提示問題會問「Choose your package manager」。這有點含糊，可能會讓一些人心中有未解的疑問：

- `cargo` 是什麼？
- 它是新的 Node.js 套件管理工具嗎？
- 為什麼要選它，而不是 `pnpm` 或 `yarn`？

如果我們決定新增一種前端語言（例如 WebAssembly 的 Golang 網頁應用程式），這個問題就會變得更含糊。我們新增了一個提示問題，在詢問選擇套件管理工具之前，先問你偏好使用哪種語言。它看起來像這樣：

```
? Choose which language to use for your frontend ›
  Rust
❯ TypeScript / JavaScript  (pnpm, yarn, npm)
```

選好前端語言之後，如果該語言有多種套件管理工具（例如 Node.js 有 npm、yarn 與 pnpm），create-tauri-app 就會接著提示你選擇要使用的套件管理工具。

另一個我們認為有問題的提示是範本選擇提示。它包含了很多範本可供選擇，而且還隨著時間不斷增加：

```
✔ Choose your package manager · pnpm
? Choose your UI template ›
  vanilla
  vanilla-ts
  vue
❯ vue-ts
  svelte
  svelte-ts
  react
  react-ts
  solid
  solid-ts
  next
  next-ts
  preact
  preact-ts
  angular
  clojurescript
  svelte-kit
  svelte-kit-ts
```

我們決定把它拆成 2 個提示問題。第一個會問要使用哪個 UI 範本：

```
✔ Choose your package manager · pnpm
? Choose your UI template ›
  Vanilla
❯ Vue
  Svelte
  React
  Solid
  Angular
  Next
  SvelteKit
  ClojureScript
  Preact
```

然後第二個會詢問該範本特有的其他選項（例如為 Vue 在 TypeScript 或 JavaScript 之間做選擇）：

```
✔ Choose your package manager · pnpm
✔ Choose your UI template · Vue - (https://vuejs.org)
? Choose your UI flavor ›
❯ TypeScript
  JavaScript
```

即使做了這些改進，範本清單仍然相當龐大，而且只會隨著時間繼續成長。接下來要檢視的，就是範本清單本身。

## 移除範本

create-tauri-app 第 2 版推出時，很快就收到了新增範本的 PR，超出了它最初推出時所包含的範本。雖然收到社群這麼多的支持令人振奮，但這確實帶來了幾個新的挑戰：

- 讓它們幾乎無法塞進單一個提示問題裡
- 維護所有範本變得越來越困難

要在展現 Tauri 的彈性、同時確保專案可維護並具備我們想要的開發體驗（DX）之間取得平衡，實在不容易。

我們決定專注於最受歡迎的前端框架，並參考 [The State of JS](https://2022.stateofjs.com/en-US/libraries/front-end-frameworks/) 這類社群調查以及我們自己的 Tauri 社群回饋作為指引。據此，我們移除了 `next`、`next-ts`、`preact`、`preact-ts`、`clojurescript`、`svelte-kit` 與 `svelte-kit-ts` 範本，也關閉了旨在新增更多範本的 PR。

## 社群維護的範本與先前版本

我們希望確保能提供一個地方，讓 Tauri 社群為他們喜愛的框架提供自己的範本。[awesome-tauri](https://github.com/tauri-apps/awesome-tauri#templates) 的範本區正是這樣的地方。我們邀請社群向 awesome-tauri 儲存庫提交 PR 附上他們的範本，讓它們能與 Tauri 社群分享。我們也會在 Tauri 網站上建立一個專區，來突顯並展示這些社群範本。

如果你仍然想使用 create-tauri-app 第 2 版的先前範本，它們仍發布在 npm 與 crates.io 上。以下是使用先前版本的方法：

```bash
# pnpm
pnpm create tauri-app@2

# yarn
yarn create tauri-app@2

# npm
npm create tauri-app@2

# Cargo
cargo install create-tauri-app --version 2.8.0 --locked
cargo create-tauri-app

# Bash
sh <(curl https://create.tauri.app/v/2.8.0/sh)

# Powershell
iwr -useb https://create.tauri.app/v/2.8.0/ps | iex
```

不過，隨著時間過去，隨著 Tauri 與前端框架持續前進，這些範本將會過時。我們建議你查看 [awesome-tauri](https://github.com/tauri-apps/awesome-tauri) 儲存庫中的社群範本，如果缺少了什麼，也歡迎提交。

---

我們希望這些變更能讓社群更容易試用 Tauri 2.0 的 alpha 與 beta 版本，也讓建立新 Tauri 應用程式的過程對每個人都更容易！我們很想聽到你的回饋，並邀請你加入[這篇文章的 GitHub Discussion](https://github.com/tauri-apps/tauri-docs/discussions/1137) 一起討論。
