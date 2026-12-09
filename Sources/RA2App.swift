import SwiftUI
import WebKit

@main
struct RA2WrapperApp: App {
    var body: some Scene {
        WindowGroup {
            GameWebView()
                .ignoresSafeArea()
                .statusBar(hidden: true)
                .persistentSystemOverlays(.hidden)
        }
    }
}

struct GameWebView: UIViewRepresentable {
    // ដូរ YOUR_USERNAME ទៅជាឈ្មោះគណនី GitHub របស់អ្នក
    let hudScriptURL = "https://raw.githubusercontent.com/YOUR_USERNAME/ra2-app/main/hud.js"
    let gameURL = URL(string: "https://game.chronodivide.com")!

    func makeCoordinator() -> Coordinator {
        Coordinator(hudScriptURL: hudScriptURL)
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.websiteDataStore = .default()

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.scrollView.isScrollEnabled = false
        webView.scrollView.bounces = false
        webView.isOpaque = false
        webView.backgroundColor = .black

        webView.load(URLRequest(url: gameURL))
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    class Coordinator: NSObject, WKNavigationDelegate {
        let hudScriptURL: String
        let cacheKey = "cached_ra2_hud_js"

        init(hudScriptURL: String) {
            self.hudScriptURL = hudScriptURL
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            fetchAndInjectHUD(into: webView)
        }

        private func fetchAndInjectHUD(into webView: WKWebView) {
            let urlString = "\(hudScriptURL)?t=\(Int(Date().timeIntervalSince1970))"
            guard let url = URL(string: urlString) else { return }

            URLSession.shared.dataTask(with: url) { [weak self] data, _, error in
                guard let self = self else { return }
                var scriptToRun: String?

                if let data = data, error == nil, let remoteJS = String(data: data, encoding: .utf8), !remoteJS.isEmpty {
                    UserDefaults.standard.set(remoteJS, forKey: self.cacheKey)
                    scriptToRun = remoteJS
                } else {
                    scriptToRun = UserDefaults.standard.string(forKey: self.cacheKey)
                }

                if let js = scriptToRun {
                    DispatchQueue.main.async {
                        webView.evaluateJavaScript(js, completionHandler: nil)
                    }
                }
            }.resume()
        }
    }
}
