package dev.prime.tvdemo;

import android.app.Activity;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.webkit.WebViewAssetLoader;
import java.io.IOException;

/** Native fullscreen launcher; the unchanged UI and routes are bundled locally. */
public class MainActivity extends Activity {
    private WebView webView;
    private static final String HOST = "appassets.androidplatform.net";

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN
            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        webView = new WebView(this);
        setContentView(webView);
        webView.setBackgroundColor(0xff0e141c);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setAllowFileAccess(false);
        webView.getSettings().setAllowContentAccess(false);
        webView.getSettings().setUseWideViewPort(true);
        webView.getSettings().setLoadWithOverviewMode(true);
        webView.getSettings().setSupportZoom(false);
        webView.getSettings().setTextZoom(100);
        webView.getSettings().setUserAgentString(webView.getSettings().getUserAgentString() + " TVExperienceDemo/1.0");
        WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", path -> {
                try {
                    String mime = path.endsWith(".js") ? "text/javascript"
                        : path.endsWith(".css") ? "text/css"
                        : path.endsWith(".svg") ? "image/svg+xml"
                        : path.endsWith(".jpg") ? "image/jpeg"
                        : path.endsWith(".html") ? "text/html" : "application/octet-stream";
                    return new WebResourceResponse(mime, "UTF-8", getAssets().open("web/" + path));
                } catch (IOException missing) { return null; }
            }).build();
        webView.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (!HOST.equals(request.getUrl().getHost())) return null;
                WebResourceResponse asset = loader.shouldInterceptRequest(request.getUrl());
                if (asset != null) return asset;
                try {
                    return new WebResourceResponse("text/html", "UTF-8", getAssets().open("web/index.html"));
                } catch (IOException missing) { return new WebResourceResponse("text/plain", "UTF-8", null); }
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                // Keep the shell on the trusted local origin. No credentials or JS bridge are exposed.
                return !HOST.equals(request.getUrl().getHost());
            }
        });
        webView.setFocusable(true);
        webView.setFocusableInTouchMode(true);
        webView.requestFocus();
        if (state == null || webView.restoreState(state) == null) webView.loadUrl("https://" + HOST + "/");
    }
    @Override public boolean dispatchKeyEvent(KeyEvent event) {
        android.view.inputmethod.InputMethodManager input = (android.view.inputmethod.InputMethodManager)getSystemService(INPUT_METHOD_SERVICE);
        if (input.isAcceptingText()) return super.dispatchKeyEvent(event);
        String key = null;
        switch (event.getKeyCode()) {
            case KeyEvent.KEYCODE_DPAD_UP: key = "ArrowUp"; break;
            case KeyEvent.KEYCODE_DPAD_DOWN: key = "ArrowDown"; break;
            case KeyEvent.KEYCODE_DPAD_LEFT: key = "ArrowLeft"; break;
            case KeyEvent.KEYCODE_DPAD_RIGHT: key = "ArrowRight"; break;
            case KeyEvent.KEYCODE_DPAD_CENTER: case KeyEvent.KEYCODE_ENTER: key = "Enter"; break;
        }
        if (key != null && webView != null) {
            if (event.getAction() == KeyEvent.ACTION_DOWN) {
                webView.evaluateJavascript("document.activeElement && document.activeElement.tagName === 'INPUT'", editing -> {
                    if ("true".equals(editing)) {
                        // Input focus opens the Android keyboard, controlled with the same remote.
                        android.view.inputmethod.InputMethodManager keyboard = (android.view.inputmethod.InputMethodManager)getSystemService(INPUT_METHOD_SERVICE);
                        keyboard.showSoftInput(webView, android.view.inputmethod.InputMethodManager.SHOW_IMPLICIT);
                    }
                });
                webView.evaluateJavascript("document.dispatchEvent(new KeyboardEvent('keydown',{key:'" + key + "',bubbles:true,repeat:" + (event.getRepeatCount() > 0) + "}))", null);
            }
            return true;
        }
        return super.dispatchKeyEvent(event);
    }
    @Override public void onBackPressed() {
        webView.evaluateJavascript("window.__primeTVBack ? window.__primeTVBack() : 'exit'", result -> {
            if ("\"exit\"".equals(result)) finish();
        });
    }
    @Override protected void onSaveInstanceState(Bundle state) { webView.saveState(state); super.onSaveInstanceState(state); }
    @Override protected void onPause() { webView.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); if (webView != null) webView.onResume(); }
    @Override protected void onDestroy() { webView.destroy(); super.onDestroy(); }
}
