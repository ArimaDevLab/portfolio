// サイト全体の文言はここで変更できます。
export const site = {
  name: "ahill",
  title: "ahill | Kintoneのカスタマイズ・プラグイン開発",
  description:
    "KintoneのカスタマイズJS・プラグイン開発と、Zapier・Makeなどとの連携を、企画・仕様設計から導入まで一人で担当します。実装にはAI（Claude Code）を活用し、短期間で形にします。",

  hero: {
    headline: ["Kintoneの手作業を、", "仕組みに変える。"],
    // 見出しの中で、オレンジのマーカーを引く言葉
    accent: "仕組み",
    // 見出しの下に並べる「できること」の札
    chips: ["プラグイン開発", "カスタマイズJS", "アプリ診断", "外部連携", "業務の整理", "導入・改善"],
    // 見出しの上に出す小さなお知らせ（不要になったら notice ごと消す）
    notice: { label: "掲載", text: "営業日計算サンプルJSが窓の杜で紹介されました", href: "/news/2026-12-08-madonomori-business-days" },
    lead: "KintoneのカスタマイズJS・プラグイン開発と、Zapier・Makeなどとの連携を、企画・仕様設計から導入まで一人で担当します。実装にはAI（Claude Code）を活用し、短期間で形にします。",
    // 最初の画面で、ノートパソコンの横に並べる4つ（products はプロダクトの数を自動で入れる）
    badges: [
      { top: "公開・試作した", big: "products", bottom: "プロダクト" },
      { top: "実装は", big: "", bottom: "AI\nClaude Code", accent: true },
      { top: "窓口は", big: "1", bottom: "人で一貫" },
      { top: "", big: "", bottom: "内容を\n外に出さない\n設計" },
    ],
  },
  email: "ahill.works@outlook.jp",

  // トップのスライダーに出す Kintone のプロダクト（並べた順に表示）。slug は content/works のファイル名
  // kind: 種類、name: サムネイルの短い名前、catch: 製品の一文（\n の位置で改行）
  // say: 最初の画面のロボットのセリフ、screen: ノートパソコンに映す画像（省略するとカード画像）
  // トップページ：製品カード（写真つき）と、3つの約束
  home: {
    // ファーストビューの大きな画面（タブで切り替え）
    showcase: [
      { key: "check", label: "ガバナンス診断", title: "Kintone 環境 健康診断レポート（デモ用の架空のデータ）", href: "/works/kintone-check", video: "/home/demo-check.mp4", img: "/home/demo-check-poster.webp", alt: "健康診断レポートの画面。サマリー、アプリ一覧、依存関係図を順に見せる動画" },
      { key: "address", label: "住所クリーナー", title: "住所の一括正規化（Kintone）", href: "/works/address-cleaner", img: "/home/demo-address.webp", alt: "住所の一括正規化の確認画面。変更前と変更後を並べて表示" },
      { key: "numbering", label: "自動採番", title: "Kintone 自動採番プラグイン（見積書アプリの例）", href: "/works/kintone-auto-numbering", img: "/home/demo-numbering.webp", alt: "見積書アプリの一覧。見積番号の列に、Q-202612-0001 の形式で番号が付いている。下に番号の書式の設定画面がある。" },
      { key: "highlight", label: "色付け", title: "Kintone 条件で色付けプラグイン（一覧の行やセルに色）", href: "/works/kintone-list-highlight", img: "/home/demo-list-highlight.webp", alt: "点検日が過ぎた行が赤、3日以内の行が黄に色付けされたKintoneの一覧と、条件と色を選ぶ設定画面" },
    ],
    products: [
      { slug: "kintone-check", name: "ガバナンス診断", line: "全アプリを読み取り専用で巡回し、健康診断レポートに。", tag: "モニター募集中", img: "check", alt: "紺色のラメの写真" },
      { slug: "address-cleaner", name: "住所クリーナー", line: "住所の表記ゆれを、一覧からまとめて整える。", tag: "モニター募集中", img: "address", alt: "青とピンクの層の写真" },
      { slug: "kintone-auto-numbering", name: "自動採番プラグイン", line: "CSV・一括登録でも、重複なく番号を付ける。", tag: "無料版あり", img: "numbering", alt: "緑の帯が重なる抽象的な画像" },
      { slug: "kintone-list-highlight", name: "条件で色付けプラグイン", line: "条件を選ぶだけで、PCとスマホの一覧に色を付ける。", tag: "無料版あり", img: "highlight", alt: "黄色から赤紫へ横の帯が重なる抽象的な画像" },
      { slug: "kintone-redact", name: "黒塗り添付", line: "添付する前に、個人情報を自動で黒塗り。", tag: "試作", img: "redact", alt: "黒とオレンジの曲面の写真" },
      { slug: "pdf-compare-viewer", name: "PDF並べて比較ビューア", line: "添付のPDFを、1画面で並べて比べる。", tag: "プラグイン", img: "pdf", alt: "白いラメの写真" },
      { slug: "passbook-ocr", name: "通帳OCR転記ツール", line: "通帳の画像を、パソコンの中だけでCSVに。", tag: "買い切り", img: "ocr", alt: "薄紫の筋の写真" },
      { slug: "gielve", name: "ジエルブ（MEO）", line: "歯科医院のGoogleマップを、毎週のやることで育てる。", tag: "運用サービス", img: "meo", alt: "紫色の質感の写真" },
    ],
    trust: [
      { k: "01", t: "読み取り専用。", d: "診断は、読み取りだけで動きます。" },
      { k: "02", t: "外には出さない。", d: "画像も結果も、パソコンの中だけで。" },
      { k: "03", t: "ひとりで最後まで。", d: "企画から導入まで、同じ人が担当します。" },
    ],
  },

  heroSlides: [
    { slug: "kintone-check", kind: "診断ツール", name: "ガバナンス診断", catch: "放置アプリも、権限の穴も、\n健康診断レポートに。", say: "いまアプリを診断してます", screen: "/works/kintone-check-summary.png" },
    { slug: "address-cleaner", kind: "プラグイン", name: "住所クリーナー", catch: "住所の表記ゆれ・建物名・\n郵便番号を、一括できれいに。", say: "いま住所を整えてます", screen: "/works/address-cleaner-screen.png" },
    { slug: "similar-records", kind: "プラグイン", name: "類似レコード", catch: "開いたレコードに、\n似ている過去の事例を\n自動で並べる。", say: "似ている事例を探してます" },
    { slug: "kintone-business-days", kind: "無料サンプルJS", name: "営業日計算JS", catch: "「3営業日後」を、\n土日祝も銀行休業日も\n飛ばして自動で入力。", say: "3営業日後を数えてます" },
    { slug: "pdf-compare-viewer", kind: "プラグイン", name: "PDF比較ビューア", catch: "添付したPDFを、\nダウンロードせずに\n並べて比べる。", say: "PDFを並べてます" },
    { slug: "record-expiry", kind: "プラグイン", name: "レコード賞味期限", catch: "放置レコードに、\n一度だけ「まだ必要？」と\n聞いて整理する。", say: "「まだ必要？」と聞いてます" },
    { slug: "kintone-cross-search", kind: "カスタマイズJS", name: "横断検索", catch: "画面の文字を囲むだけで、\n複数のアプリを\nまとめて検索。", say: "アプリをまとめて検索中" },
    { slug: "kintone-redact", kind: "プラグイン", name: "黒塗り添付", catch: "添付する前に、\n個人情報を自動で黒塗り。", say: "個人情報を黒塗り中" },
  ],

  // 問い合わせフォームの送信先。Formspree でフォームを作り、表示された URL（https://formspree.io/f/xxxx）を入れる。
  // 空のあいだは、送信ボタンを押すとメールアプリが入力内容入りで開く。
  // トップの「つくったもの」：系統ごとのタブ。並び順もここで決める（name は一覧での短い名前）
  productCategories: [
    { key: "kintone", label: "Kintone", lead: "Kintoneのプラグイン・カスタマイズ", main: true, items: [
      { slug: "kintone-check", name: "棚卸し・ガバナンス診断" },
      { slug: "address-cleaner", name: "住所クリーナー for Kintone" },
      { slug: "similar-records", name: "類似レコード表示" },
      { slug: "pdf-compare-viewer", name: "PDF並べて比較ビューア" },
      { slug: "record-expiry", name: "レコード賞味期限" },
      { slug: "kintone-cross-search", name: "Kintone横断検索" },
      { slug: "kintone-redact", name: "黒塗り添付プラグイン" },
      { slug: "kintone-auto-numbering", name: "自動採番プラグイン" },
      { slug: "kintone-list-highlight", name: "条件で色付けプラグイン" },
      { slug: "kintone-business-days", name: "営業日計算サンプルJS" },
    ] },
    { key: "local", label: "ローカルツール", lead: "書類やデータを外に出さず、パソコンの中で完結するツール", more: { href: "/local", label: "ローカルツールの紹介ページへ" }, items: [
      { slug: "passbook-ocr", name: "通帳OCR転記ツール" },
      { slug: "pdf-seamless", name: "PDFシームレス" },
      { slug: "pasha-copy", name: "パシャコピー" },
      { slug: "ai-subtitle", name: "AI字幕・文字起こし" },
    ] },
    { key: "work", label: "業務効率化", lead: "書類やデータの手作業を減らす", items: [
      { slug: "hojokin-alert", name: "補助金アラート", isNew: true },
      { slug: "jp-address-api", name: "住所正規化・英語表記API" },
      { slug: "shido-note", name: "指導ノート" },
    ] },
  ],

  // 作品集（/lab）：仕事以外で作ったもの。トップには出さず、リンクだけ置く
  labCategories: [
    { key: "web", label: "くらし・便利", lead: "毎日のブラウザ作業を、ちょっと楽に", items: [
      { slug: "bridge-note", name: "Bridge Note", isNew: true },
      { slug: "trend-watcher", name: "Trend Watcher" },
      { slug: "tabless-search", name: "タブ無し検索" },
    ] },
    { key: "live", label: "エンタメ", lead: "配信を、もっとにぎやかに", items: [
      { slug: "boxlate", name: "枠内だけ翻訳（Boxlate）", isNew: true },
      { slug: "futarchy-snake", name: "Futarchy Snake" },
      { slug: "textileaf", name: "Textileaf" },
      { slug: "twitch-avatar", name: "Twitchアバター" },
    ] },
    { key: "play", label: "ゲーム・知育", lead: "子どもと、だれかと、ひとりでも", items: [
      { slug: "heya-timer", name: "へやタイマー", isNew: true },
      { slug: "penguin-town", name: "ペンギンタウン", isNew: true },
      { slug: "shizuku", name: "しずくのおうち時間", isNew: true },
      { slug: "ugoku-oekaki", name: "うごく！おえかき", isNew: true },
      { slug: "pato-car", name: "パトカーで つかまえろ！" },
      { slug: "onstayly", name: "いるだけの町" },
      { slug: "crowd-tag", name: "Crowd Tag" },
    ] },
    { key: "biz", label: "仕事まわり", lead: "Kintoneや書類まわりの、無料で使えるサンプルとツール", items: [
      { slug: "kintone-business-days", name: "営業日計算サンプルJS（Kintone）" },
      { slug: "pdf-seamless", name: "PDFシームレス" },
      { slug: "jp-address-api", name: "住所正規化・英語表記API" },
    ] },
  ],
  contactFormEndpoint: "https://formspree.io/f/mkjjeybd",

  // ローカルツールの紹介ページ（/local）
  local: {
    headline: ["大事な書類を、", "クラウドに上げない", "仕事道具。"],
    lead: "通帳、PDF、スクショ、録音。読み取りや変換を、インターネットに送らずパソコンの中だけで行うツールをまとめました。",
    chips: ["処理は端末の中だけ", "ブラウザで試せる", "無料のものから"],
    whyTitle: "「便利だけど、この書類はクラウドに入れられない」に。",
    whyLead: "情報流出のニュースが続き、顧客の通帳や社内の資料をウェブサービスに上げることをためらう職場が増えています。ここにあるツールは、ファイルを読み込んでも、その中身を外へは送りません。",
    why: [
      { icon: "pc", title: "パソコンの中で完結", body: "画像やPDFの読み取り、黒塗り、文字起こしは、すべて使っている端末の中で処理します。" },
      { icon: "web", title: "インストールなしで試せる", body: "多くはブラウザで開くだけ。社内PCにソフトを入れる申請の前に、まず使い勝手を確かめられます。" },
      { icon: "kintone", title: "Kintoneにもつなげる", body: "読み取った結果をKintoneに入れる、添付する前に黒塗りする。業務の流れに合わせて調整できます。" },
    ],
    // slug は content/works のファイル名。who: 向いている職場
    tools: [
      { slug: "passbook-ocr", who: "会計事務所・経理", name: "通帳OCR転記ツール", body: "通帳のスキャン画像やPDFから取引を読み取り、CSVに。顧問先の通帳の転記作業を減らします。", tags: ["OCR", "Web版あり"], cover: "/works/passbook-ocr-web.png" },
      { slug: "pdf-seamless", who: "設計・建設・法務", name: "PDFシームレス", body: "複数のPDFを1画面に並べて、書き込み・版の比較・注釈の見比べ。図面や契約書の確認に。", tags: ["PDF", "無料", "Web版あり"] },
      { slug: "pasha-copy", who: "総務・サポート窓口", name: "パシャコピー", body: "スクショの文字を読み取り、写り込んだ電話番号や名前を自動で黒塗り。共有する前のひと手間に。", tags: ["OCR", "個人情報の黒塗り", "無料"] },
      { slug: "ai-subtitle", who: "広報・会議の記録", name: "LocalTranscriber（字幕・文字起こし）", body: "動画や録音をPCの中だけで文字起こし。公開前の素材や、社内の録音にも使えます。", tags: ["文字起こし", "Windows"] },
    ],
    scope: "ブラウザ版は、最初にツール本体と読み取り用のデータを読み込みます。その後の処理で、通帳やPDFなどのファイルの中身を外部へ送ることはありません。",
    pack: {
      name: "ローカル導入支援パック",
      lead: "ツールを配って終わりにせず、社内で使える状態まで一緒に整えます。セキュリティ担当の方への説明資料もご用意します。",
      price: "20,000円〜",
      priceNote: "1社あたり・買い切り（税別）。PCの台数や拠点の数で変わります。月額の費用はかかりません",
      steps: [
        { t: "業務のヒアリング", d: "どの書類を、誰が、どれくらい扱うか" },
        { t: "ツールの選定と設定", d: "社内PCでの動作確認、使う項目の調整" },
        { t: "使い方の説明会（オンライン30分）", d: "説明資料と、セキュリティ担当向けの説明書つき" },
        { t: "Kintone連携のご相談", d: "CSV取り込み、添付前の黒塗りなど" },
      ],
      note: "ツールの改修や、Kintoneプラグインの作成は別途お見積もりです。",
    },
  },

  // できること：左の見出しと、中心から6方向に広がる図
  service: {
    headline: ["「標準機能では", "できません」で、"],
    accent: "終わらせない。",
    lead: "Kintoneの標準機能で届かないところを、カスタマイズ・プラグイン・外部連携で埋めます。新しく作るだけでなく、今あるアプリの見直しや、「これ、Kintoneでできる？」というご相談からお受けします。",
    bubbles: ["この計算、自動にできる？", "アプリが増えすぎて…", "チャットにも通知したい"],
    items: [
      { icon: "code", title: "カスタマイズJS", body: ["自動計算・入力チェック", "画面の使いやすさの調整"] },
      { icon: "plug", title: "プラグイン開発", body: ["設定画面つきで", "担当者が自分で変えられる"] },
      { icon: "link", title: "外部サービス連携", body: ["Zapier・Make・API", "フォームやチャットと"] },
      { icon: "doc", title: "帳票・PDF", body: ["帳票の表示・PDFの比較", "個人情報の黒塗り"] },
      { icon: "check", title: "アプリの見直し", body: ["放置アプリ・権限・重複を", "数字で洗い出す"] },
      { icon: "talk", title: "まずは相談", body: ["「これってできる？」を", "オンラインでその場で"], href: "/contact" },
    ],
  },

  process: [
    { title: "ヒアリング", body: "いまの業務と、困っていることを伺います。何をつくるか決まっていなくても大丈夫です。" },
    { title: "仕様の整理", body: "画面・ルール・例外まで含めて仕様書にまとめ、判断が分かれるところを一緒に決めます。" },
    { title: "試作と実装", body: "仕様とテストを先に用意し、AIを活用して短期間で形にします。途中で触って確かめられます。" },
    { title: "確認と公開", body: "仕様どおりに動くかを確かめ、公開や社内への導入までを担当します。" },
    { title: "運用と改善", body: "使われ方を見ながら、直したいところや足りないところを少しずつ改善します。" },
  ],

  about: {
    title: "何をつくるかを決めて、最後まで届ける。",
    body: [
      "Kintoneを中心に、企画・仕様設計・品質確認・公開を担当するプロダクトマネージャーです。「こういうものがほしい」という段階からご一緒し、誰の何を解決するのかを整理して、仕様に落とし込みます。",
      "実装にはAI（Claude Code）を活用しています。先に仕様とテストを用意してから任せるので、速さと品質を両立できます。これまでのツールやサービスは、すべて企画から公開まで自分で担当してきました。",
      "最近は、歯科医院向けのGoogleマップ運用サービス「ジエルブ」も始めました。ツールをつくるだけでなく、続けて支える仕事にも広げています。",
    ],
  },

  // トップのヒーローの下に並べる数字（products は公開・試作したプロダクトの数を自動で入れる）
  stats: [
    { value: "products", label: "公開・試作したプロダクト" },
    { value: "1", label: "企画から公開まで、窓口はひとつ" },
    { value: "AI", label: "Claude Code で短期間に形に" },
  ],

  // トップの「私について」の右に並べる3つ
  aboutPoints: [
    { title: "先に仕様とテストをつくる", body: "実装の前に「何ができれば完成か」を決めるので、手戻りが少なくなります。" },
    { title: "AI（Claude Code）で速く形に", body: "仕様とテストを渡してから任せるので、速さと品質を両立できます。" },
    { title: "企画から公開まで一人で", body: "これまでのツールやサービスは、すべて企画から公開まで自分で担当してきました。" },
  ],

  // 「私について」ページ（/about）
  profile: {
    lead: "ahill（アヒル）として、Kintoneのカスタマイズやプラグインを中心に、業務の手作業を仕組みに置き換える道具を、企画から公開まで一人でつくっています。",
    points: [
      { title: "決めるのは人、書くのはAI", body: "何をつくるか、どう動くべきか、何を正解とするかは自分で決め、仕様書とテストにしてから実装をAIに任せます。" },
      { title: "確かめてから出す", body: "評価用のデータや、調整に使っていないデータで動きを確かめ、分からないことは分からないと書いてから公開します。" },
      { title: "小さく出して直す", body: "まず触れる形で公開し、使われ方を見ながら少しずつ直していく進め方を得意としています。" },
    ],
  },

  // 私について：AI（Claude）に聞いた印象。いっしょに作業してきた中で見えたこと
  // 私について：使っている道具と、それで作ったもの（works は content/works のファイル名）
  skills: {
    lead: "「何が使えるか」より「何を作ったか」で見てもらえるよう、道具ごとに実際のプロダクトを並べました。",
    places: { n: 5, label: "公開している場所", note: "Chrome・Edge・Twitch・Vercel・GitHub Pages" },
    groups: [
      { en: "BUILD", ja: "つくる", tools: [
        { name: "Claude", role: "設計・実装・レビュー", body: "仕様を一緒に詰めて、コードとテストを書く相棒。ほぼすべてのプロダクトで使っています。", badge: "すべてのプロダクト", works: [] },
        { name: "Gemini", role: "調べもの・画面の確認", body: "Claudeと使い分けて、調べものや画面のチェックに。", works: [] },
        { name: "GitHub", role: "コード管理・公開", body: "すべてのコードを管理。GitHub Pagesでそのまま公開も。", works: ["ugoku-oekaki", "shizuku", "passbook-ocr"] },
      ] },
      { en: "SHIP", ja: "公開する", tools: [
        { name: "Vercel", role: "Webアプリの公開", body: "Next.jsのサイトやWebアプリを公開。このサイトもVercelです。", works: ["penguin-town", "bridge-note", "pdf-seamless"] },
        { name: "Supabase", role: "ログイン・データベース", body: "GitHubログインや、みんなの投稿を保存する仕組みに。", works: ["bridge-note", "onstayly"] },
      ] },
      { en: "WORK", ja: "業務をつくる", tools: [
        { name: "Kintone", role: "JSカスタマイズ・プラグイン・REST API", body: "画面の改修から、プラグイン、外部連携、環境全体の診断ツールまで。", badge: "kintone", works: ["address-cleaner", "similar-records", "pdf-compare-viewer", "kintone-redact"] },
      ] },
      { en: "CONNECT", ja: "つなぐ・申請する", tools: [
        { name: "Chrome ウェブストア", role: "拡張機能の公開と審査", body: "権限の説明やプライバシーポリシーも自分で用意して公開。", badge: "3本公開", works: ["trend-watcher", "tabless-search", "boxlate"] },
        { name: "Edge アドオン", role: "Edge版の公開", body: "Chrome版をEdgeにも展開。", badge: "2本公開", works: ["trend-watcher", "tabless-search"] },
        { name: "Twitch API", role: "配信向けの拡張・ツール", body: "開発者登録して、チャットや配信画面と連携。", works: ["twitch-avatar", "boxlate", "futarchy-snake"] },
      ] },
    ],
    also: ["OCR・文字起こしのローカル処理", "プライバシーポリシー・利用規約の作成", "使い方ガイド・マニュアル作り", "SVGイラスト・アイコン", "Next.js / TypeScript"],
  },

  // 料金ページ（/pricing）。金額は税別
  pricing: {
    monitor: { slots: 5, until: "2027年3月末", after: "50,000円" },
    plans: [
      {
        key: "check", ask: "まずは現状を知りたい", name: "Kintone健康診断", main: true,
        price: "無料", was: "50,000円", priceNote: "モニター（先着5社・2027年3月末まで）",
        body: "使っていないアプリ、重複しているアプリ、広すぎる権限を洗い出し、「どこから直すと効果が大きいか」を優先順位つきのレポートにまとめます。30分の報告会つき。",
        exTitle: "こんな結果が出ます", ex: "「1年以上使われていないアプリ 12個」「全員が編集できるアプリ 5個」など、数字で分かるレポート",
        tags: ["アプリ20個まで", "約1週間", "事前の打ち合わせなし"],
        sample: { label: "診断レポートの見本を見る", href: "/kintone-check/index.html" },
      },
      {
        key: "fix", ask: "ちょっとした不便を直したい", name: "ちょい改修パック",
        price: "30,000", unit: "円〜 / 1機能", priceNote: "3機能まとめて 80,000円〜",
        body: "自動計算、入力チェック、一覧の色分けなど、「標準機能ではできません」と言われた小さな不便を直します。テスト用の環境で確かめてから本番に反映します。",
        exTitle: "よくある例", ex: "見積金額の自動計算＋期限切れの行を赤く表示 → 約50,000円",
        tags: ["最短3営業日", "仕様メモ・テスト込み"],
      },
      {
        key: "project", ask: "仕組みごと変えたい", name: "連携・業務改善プロジェクト",
        price: "150,000", unit: "円〜", priceNote: "API連携・プラグイン開発は 300,000円〜",
        body: "フォームやチャット、外部サービスとKintoneをつなぎ、手作業の転記をなくします。業務の整理から一緒に考え、試作を見ながら進めます。",
        exTitle: "よくある例", ex: "Webフォームの回答をKintoneに自動登録し、担当者のチャットに通知 → 約180,000円",
        tags: ["約2週間〜2か月", "個別見積もり"],
      },
    ],
    // 月額・買い切りで使えるプラグイン・製品（販売準備中のものは soon: true）
    products: [
      {
        key: "address-cleaner", name: "住所クリーナー for Kintone", soon: false, href: "/works/address-cleaner",
        badge: "先着3社 モニター募集中",
        lead: "住所の表記ゆれを直し、郵便番号・建物名・階・部屋・英語住所を別の項目に書き分けるプラグイン。今ある住所は「初回データ整備パック」でまとめて整え、その後に増える住所は月額プランで整えます。",
        plans: [
          { name: "初回データ整備パック", price: "30,000", unit: "円", limit: "30日間・30,000件まで", sub: "設定代行（10,000円相当）込み。ご自身のプラグインで一括処理します", main: true },
          { name: "お試し", price: "0", unit: "円 / 30日間", limit: "期間中 1,000件まで" },
          { name: "ライト", price: "3,000", unit: "円 / 月", limit: "月 5,000件まで・最低3か月から", sub: "年額 30,000円（2か月分お得）" },
          { name: "スタンダード", price: "8,000", unit: "円 / 月", limit: "月 30,000件まで・最低3か月から", sub: "年額 80,000円（2か月分お得）" },
        ],
        options: "大口（月 30,000件を超える場合）はお見積もり ／ 設定代行 10,000円 ／ 保守 10,000円/月〜",
        note: "先着3社さまに、初回データ整備パックを無料でご提供するモニターを募集しています。整備パックは30日が過ぎると止まり、月額プランに自動で切り替わることはありません。月額プランは最低3か月からのご契約で、その後は1か月単位で解約できます（解約したい月の前月末までにご連絡ください）。支払いは銀行振込（請求書払い）で、上限を超えても自動で課金されることはありません。",
        cta: { label: "モニターに申し込む", href: "/contact?topic=address-monitor" },
      },
      {
        key: "passbook-ocr", name: "通帳OCR転記ツール", soon: false, href: "/works/passbook-ocr",
        lead: "通帳のスキャン画像やPDFから取引を読み取り、パソコンの中だけでCSVにする転記ツール（Windows）。画像も読み取り結果も外部へ送りません。月額はかからない買い切りです。",
        plans: [
          { name: "体験版", price: "0", unit: "円", limit: "表示・出力できる行数に制限あり", sub: "ブラウザで試せるWebお試し版もあります" },
          { name: "先行モニター卒業価格", price: "4,980〜9,800", unit: "円", limit: "買い切り・モニターに参加中の方へのご案内", sub: "事例の掲載とご感想をいただく代わりの価格です" },
          { name: "通常版（1ライセンス）", price: "14,800", unit: "円", limit: "買い切り・1事業所内ならPCの台数制限なし", main: true },
        ],
        note: "お支払いは銀行振込で、入金の確認後、ダウンロードリンクをメールでお送りします（7営業日以内）。お申し込みは、お問い合わせフォームまたはメールからお受けしています。詳しくは特定商取引法に基づく表記・利用規約をご覧ください。",
        cta: { label: "購入について相談する", href: "/contact" },
      },
    ],
    care: [
      { name: "保守ライト", price: "10,000", items: ["作ったものの不具合対応", "Kintoneの大きな更新のときの動作確認（年4回ほど）", "メール相談 月5件まで（3営業日以内にお返事）"] },
      { name: "保守スタンダード", price: "30,000", items: ["ライトの内容すべて", "小さな修正 月2時間まで", "月1回のオンライン相談（30分）"] },
    ],
    includes: ["ヒアリング、仕様のまとめ", "実装、テスト、設置", "簡単な使い方の説明"],
    excludes: ["Kintoneや外部サービスの利用料", "有料プラグインのライセンス料", "途中での大きな仕様変更（その都度ご相談）"],
    flow: [
      { t: "ご相談", d: "フォームかメールで。2営業日以内にお返事します" },
      { t: "ヒアリング", d: "30分のオンラインで（無料）" },
      { t: "お見積もり", d: "仕様のご提案と一緒に（無料）" },
      { t: "試作・ご確認", d: "動くものを見ながら調整します" },
      { t: "公開・保守", d: "必要に応じて保守プランへ" },
    ],
    monitorFlow: [
      { t: "フォームで申し込み", d: "会社名、アプリのだいたいの数、気になっていることを書いてください" },
      { t: "手順書が届く", d: "診断用アカウントの作り方を1枚にまとめてお送りします" },
      { t: "アカウントを発行", d: "わからなければ15分だけ画面を見ながらご案内します" },
      { t: "約1週間でレポート", d: "30分の報告会で、結果と直す順番をお伝えします" },
    ],
    monitorTerms: [
      "診断の結果を、事例として紹介させてください（社名を出さず「製造業・社員50名」のような形でもかまいません）",
      "使ってみた感想を聞かせてください。「お客さまの声」として載せる場合は、事前に確認します",
      "30分の報告会（オンライン）にご参加ください",
    ],
    monitorSafety: [
      "読むのはアプリの設定と、レコードの件数・最終更新日時・直近の更新者だけです。顧客名や金額などの業務データと添付ファイルは読みません",
      "Kintoneへの書き込みや削除は一切しません（ツールの仕組みとして、読み取り以外の操作を送れないようにしています）",
      "取得した情報とレポートは、診断を行うPCの中だけに保存し、外部のサービスには送りません",
      "診断が終わったら、診断用アカウントは削除してください",
    ],
    faq: [
      { q: "何を頼めばいいか決まっていなくても相談できますか？", a: "はい。「この作業が面倒」という段階からで大丈夫です。迷ったら健康診断から始めるのがおすすめです。" },
      { q: "本番のデータを触られるのが心配です。", a: "開発はテスト用の環境とダミーのデータで行い、本番へは確認が済んでから反映します。お預かりした情報は作業の目的以外に使わず、ご希望があれば秘密保持契約を結びます。" },
      { q: "AIを使って開発すると聞きました。データがAIに送られませんか？", a: "AIに渡すのは、コードと仕様、テスト用のダミーデータだけです。お客さまの本番のレコードはAIに渡しません。" },
      { q: "支払い方法は？", a: "銀行振込（請求書払い）です。プロジェクト型は、着手時50％・納品時50％でお願いしています。" },
      { q: "補助金は使えますか？", a: "制度によって対象が異なります。申請はお客さま側で行っていただく形ですが、見積書などの書類はご用意します。" },
    ],
  },

  contact: {
    title: "まずは、お話を聞かせてください。",
    body: "何をつくるか決まっていない段階や、Kintoneのどこを自動化できるか知りたい、といったご相談も歓迎です。",
  },
};
