---
title: Linux 圖形問題
---

在 Linux 上，Tauri 透過 WebKitGTK 進行渲染。在某些設定下（最常見的是 NVIDIA GPU），WebKitGTK 與圖形驅動程式之間會產生不一致，導致從空白視窗到細微渲染問題等各種狀況。本頁彙整了已知的症狀與因應方法。原始回報請參閱 [tauri-apps/tauri#9394](https://github.com/tauri-apps/tauri/issues/9394)。

## 常見症狀

- 視窗開啟了，但一直是空白或白色。
- 視窗閃爍，尤其是在調整大小時。
- 應用程式在調整大小時結束，且沒有有用的錯誤輸出。
- 主控台顯示 `AcceleratedSurfaceDMABuf was unable to construct a complete framebuffer`。
- 主控台顯示 `Gdk-Message: Error 71 (Protocol error) dispatching to Wayland display.`。

這些問題大多源於 WebKitGTK 的 DMABUF 渲染器要求了 NVIDIA 驅動程式未提供的緩衝區格式。上游討論請參閱 [WebKitGTK 錯誤追蹤系統](https://bugs.webkit.org/show_bug.cgi?id=261874)與 [NVIDIA 論壇](https://forums.developer.nvidia.com/t/geforce-rtx-4070-flickering-issue-when-using-the-dmabuf-renderer-in-webkitgtk/274741)。

## 因應方法

請依序嘗試以下方法。越前面的方法越能保留硬體加速。

1. 確認核心模式設定（kernel mode setting）已開啟。545 版之前的 NVIDIA 驅動程式通常需要將 `nvidia_drm.modeset=1` 設為核心參數。
2. 設定 `__NV_DISABLE_EXPLICIT_SYNC=1`。這通常能修復 Wayland 的 `Error 71` 當機，且不會有任何效能代價。
3. 設定 `WEBKIT_DISABLE_DMABUF_RENDERER=1`。可修復 DMABUF framebuffer 錯誤與 `Error 71` 當機，代價是失去較快的渲染路徑。
4. 設定 `WEBKIT_DISABLE_COMPOSITING_MODE=1`。這是針對調整大小時無聲當機的最後手段，會完全停用加速合成。

你可以在 shell 中設定這些變數來測試，或在 `main()` 中、webview 建立之前設定它們，這樣使用者就不必自行設定：

```rust
fn main() {
  // Workaround for WebKitGTK on NVIDIA, see tauri-apps/tauri#9394
  // `set_var` is `unsafe` since Rust 2024: call it before any other thread is spawned
  #[cfg(target_os = "linux")]
  unsafe {
    std::env::set_var("WEBKIT_DISABLE_DMABUF_RENDERER", "1");
  }

  tauri::Builder::default()
    // ...
#     .run(tauri::generate_context!())
#     .expect("error while running tauri application");
}
```

只有在你已確認自己的應用程式確實受影響時，才應無條件發布這樣的覆寫設定。它會為所有人（包括在正常設定上運作的使用者）停用較快的渲染路徑。

## 無聲失敗：WebGL 與 canvas

並非所有問題都會當機或顯示錯誤。WebGL 與 canvas 內容可能會無聲地落入緩慢的路徑，而應用程式的其他部分看起來卻一切正常。有兩件事讓這類問題難以從前端內部偵測：

- 即使結果是由軟體光柵化器或緩慢的呈現路徑支援，WebGL2 context 仍能成功建立。沒有錯誤可供捕捉。
- WebKitGTK 為了指紋防護，會遮蔽 WebGL 渲染器字串。`WEBGL_debug_renderer_info` 在每台 Linux 機器上都會回報 `Apple GPU`，因此你無法檢查 context 背後實際使用的是什麼。

在實務上，這會表現為 WebGL 密集檢視畫面（終端機模擬器、編輯器、地圖、圖表）中的高輸入延遲或低幀率，而相同程式碼在一般瀏覽器中卻很快。如果你的應用程式有 WebGL 渲染路徑，請為它在 Linux 上提供非 WebGL 的後備方案，並考慮提供一個設定讓使用者切換，而不是信任 context 會告訴你真相。
