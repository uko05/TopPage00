document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     (A) 既存サイドバーJSがある場合の安全化
     ========================= */
  const toggleButton = document.getElementById("toggle-button");
  const sidebar = document.getElementById("sidebar");

  if (toggleButton && sidebar) {
    toggleButton.addEventListener("click", () => {
      sidebar.classList.toggle("hidden");
      const isExpanded = !sidebar.classList.contains("hidden");
      toggleButton.setAttribute("aria-expanded", String(isExpanded));
      toggleButton.setAttribute("aria-label", isExpanded ? "メニューを閉じる" : "メニューを開く");
    });

    // 親ノード複数対応（将来の保守用）
    document.querySelectorAll(".parent-node").forEach((parent) => {
      parent.addEventListener("click", (event) => {
        event.preventDefault();
        const next = parent.nextElementSibling; // 直後のULを想定
        if (!next || !next.classList.contains("child-nodes")) return;

        next.classList.toggle("active");
        const isActive = next.classList.contains("active");

        // 先頭の▼/▶だけ切替（テキスト崩れを防ぐ）
        const label =
          parent.getAttribute("data-label") ||
          parent.textContent.replace(/^▼\s*|^▶\s*/, "");
        parent.setAttribute("data-label", label);
        parent.textContent = `${isActive ? "▼" : "▶"} ${label}`;
      });
    });
  }

  /* =========================
     (B) トップ(index)の言語切替（localStorage: "lang"）
     ※ data-i18n 方式で統一
     ========================= */

  const langRadios = document.querySelectorAll('input[name="lang"]');

  // トップページ判定（site-titleが存在しないページでは何もしない）
  const siteTitle = document.getElementById("site-title");
  if (!siteTitle || !langRadios.length) return;

  // i18n辞書（HTMLの data-i18n とキー名を一致させる）
  const dict = {
    ja: {
      homeTitle: "うーこの部屋",
      secUpdates: "更新履歴",
      updatesLoading: "読み込み中...",
      updatesEmpty: "最近の更新はありません",
      updatesError: "更新履歴を取得できませんでした",
      secTools: "便利ツール",
      secRanking: "推しキャラランキング",
      secFree: "フリーフォーマット",
      secCheck: "チェックシート",
      secGame: "ゲーム",
      secUkoPoint: "うーこポイント",
      secSilverPalace: "白銀の城",
      friend: "＜友達ください…",
      accountLink: "アカウント管理（登録は任意です）",
      langJa: "JP",
      langEn: "EN",

      cardGenshinArtifact: "これいる聖遺物",
      cardGenshin: "原神",
      cardGenshinFree: "原神",
      cardStarrailPath: "スタレ【運命】",
      cardStarrailElem: "スタレ【属性】",
      cardStarrail: "スタレ",
      cardGenshinCheck: "#原神チェックシート",
      cardStarRailCheck: "#スタレチェックシート",
      cardGenshinQuiz: "原神クイズ王",
      cardGenshinZoomUp: "原神ズームアップ",
      cardGenshinOmikuji: "原神おみくじ",
      cardNTEChecker: "NTEチェッカー",
      cardPlayMaker: "原神・スタレ画面メーカー",
      cardGazou: "画像切り抜き連番保存ツール",
      cardStorage17: "画像保管庫",
      cardFriendBoard: "フレンド募集掲示板",
      cardArcanaTrade: "原神アルカナ交換所",
      cardUPoint: "うーこポイント交換所",
      cardUkoAuction: "うーこオークション",
      cardUpChinchiro: "UPチンチロ",
      cardSilverPalaceKeiji: "ビルドチェック",
    },
    en: {
      homeTitle: "Uko's Room",
      secUpdates: "Recent Updates",
      updatesLoading: "Loading...",
      updatesEmpty: "No recent updates",
      updatesError: "Failed to load recent updates",
      secTools: "Useful Tools",
      secRanking: "Oshi Character Ranking",
      secFree: "Free Format",
      secCheck: "Check Sheet",
      secGame: "Game",
      secUkoPoint: "Uko Points",
      secSilverPalace: "Silver Palace",
      friend: "< Follow me on X!",
      accountLink: "Account Center (registration optional)",
      langJa: "JP",
      langEn: "EN",

      cardGenshinArtifact: "Artifact Check(JP Only)",
      cardGenshin: "Genshin",
      cardGenshinFree: "Genshin(JP Only)",
      cardStarrailPath: "Star Rail (Path)",
      cardStarrailElem: "Star Rail (Element)",
      cardStarrail: "Star Rail(JP Only)",
      cardGenshinCheck: "Genshin",
      cardStarRailCheck: "Star Rail",
      cardGenshinQuiz: "Genshin Quiz(JP Only)",
      cardGenshinZoomUp: "Genshin ZoomUp(JP Only)",
      cardGenshinOmikuji: "Genshin Divination",
      cardNTEChecker: "NTE Checker(JP Only)",
      cardPlayMaker: "Genshin/StarRail Screen Maker",
      cardGazou: "Image Crop Tool(JP Only)",
      cardStorage17: "Image Storage(JP Only)",
      cardFriendBoard: "Friend Recruitment Board",
      cardArcanaTrade: "Genshin Arcana Trade(JP Only)",
      cardUPoint: "Uko Point Exchange",
      cardUkoAuction: "Uko Auction",
      cardUpChinchiro: "UP Chinchiro",
      cardSilverPalaceKeiji: "Build Check(JP Only)",
    },
  };

  function applyLang(lang) {
    const d = dict[lang] || dict.ja;

    // 言語を保存（他サイトと統一）
    localStorage.setItem("lang", lang);

    // data-i18n を持つ要素を全部差し替え（キーがある時だけ更新）
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(d, key)) {
        el.textContent = d[key];
      }
    });

    // <html lang=""> も更新（任意だけど良い）
    document.documentElement.lang = lang;
  }

  // 初期言語
  const savedLang = localStorage.getItem("lang");
  const initialLang = (savedLang === "en" || savedLang === "ja") ? savedLang : "ja";

  // ラジオ反映
  const targetRadio = document.querySelector(`input[name="lang"][value="${initialLang}"]`);
  if (targetRadio) targetRadio.checked = true;

  // 初期適用
  applyLang(initialLang);

  // 変更時
  langRadios.forEach((radio) => {
    radio.addEventListener("change", (e) => applyLang(e.target.value));
  });

});
