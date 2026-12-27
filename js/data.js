const PORTFOLIO_DATA = {

  // ===========================
  // 原著論文
  // ===========================
  papers: [
    {
      year: '2026',
      type: 'Journal Article · In press',
      title: 'Integrated RNA-seq and ATAC-seq profiling for assessing chemically induced inflammatory responses in human TK6 cells',
      authors: '<span class="me">Keigo YAMAKITA</span>, Manabu Yasui, Masamitsu Honma, Kei-ichi Sugiyama, 他',
      venue: '<i>Genes and Environment</i>（2026年12月受理・掲載準備中）※リンク先はプレプリント版（Research Square）',
      tags: ['RNA-seq', 'ATAC-seq', '炎症応答'],
      link: 'https://doi.org/10.21203/rs.3.rs-11215949/v1',
    },
    {
      year: '2025',
      type: 'Journal Article',
      title: 'Dual-directional epi-genotoxicity assay for assessing chemically induced epigenetic effects utilizing the housekeeping TK gene',
      authors: 'Haruto Yamada, Mizuki Odagiri, <span class="me">Keigo YAMAKITA</span>, 他',
      venue: 'Scientific Reports, 2025, 15, 7780',
      tags: ['エピゲノム', 'Genotoxicity', 'TK gene'],
      link: 'https://www.nature.com/articles/s41598-025-92121-6',
    },
  ],

  // ===========================
  // 学会発表（時系列・新しい順）
  // ===========================
  presentations: [
    {
      year: '2026年12月4日',
      type: 'ポスター · 口頭',
      title: 'クロマチン構造動態に着目した非遺伝毒性発がん物質の評価法の確立',
      authors: '<span class="me">山北 啓吾</span>、他7名',
      venue: '第49回日本分子生物学会年会（BMB2026、横浜）',
      tags: ['ATAC-seq', 'RNA-seq', '非遺伝毒性'],
      link: 'https://www.aeplan.co.jp/bmb2026/',
    },
    {
      year: '2026年11月14日',
      type: 'ポスター',
      title: 'ATAC-seqを用いたクロマチン構造解析による非遺伝毒性影響評価法の確立',
      authors: '<span class="me">山北 啓吾</span>、他7名',
      venue: '日本環境変異原ゲノム学会第55回大会（東京）',
      tags: ['ATAC-seq', 'クロマチン構造', '非遺伝毒性'],
      link: 'https://www.jems2026.jp/index.html',
    },
    {
      year: '2026年11月14日',
      type: 'ポスター',
      title: '化学物質を起因とした炎症の解消におけるDNA脱メチル化酵素TETの役割の解明',
      authors: '黒木 志龍、<span class="me">山北 啓吾</span>、他2名',
      venue: '日本環境変異原ゲノム学会第55回大会（東京）',
      tags: ['TET', '炎症応答', 'DNAメチル化'],
      link: 'https://www.jems2026.jp/index.html',
    },
    {
      year: '2026年10月12日',
      type: 'ポスター · 口頭（英語）',
      title: 'Establishment of a Chromatin Dynamics-Based Assessment Framework for Non-Genotoxic Carcinogens',
      authors: '<span class="me">Keigo YAMAKITA</span>、他7名',
      venue: '2026 EMGS Annual Meeting（オンライン）',
      tags: ['ATAC-seq', '非遺伝毒性', '国際'],
      link: 'https://emgs-us.org/page/2026_EMGS',
    },
    {
      year: '2026年10月2日',
      type: 'ポスター',
      title: 'クロマチン構造の変化に着目した化学物質の新たな影響評価指標の確立',
      authors: '<span class="me">山北 啓吾</span>、他1名',
      venue: '生命情報科学若手の会 第18回年会（神奈川）',
      tags: ['ATAC-seq', 'クロマチン構造', '化学物質'],
      link: 'https://www.bioinfowakate.org/activities/meetings/%E7%AC%AC18%E5%9B%9E-%E5%B9%B4%E4%BC%9A',
    },
    {
      year: '2026年7月30日',
      type: '口頭',
      title: 'ATAC-seqを用いたクロマチン構造を基準とした非遺伝毒性影響評価法の確立',
      authors: '<span class="me">山北 啓吾</span>',
      venue: '変異機構研究会 第37回「夏の学校」（大阪）',
      tags: ['ATAC-seq', '非遺伝毒性', '化学物質'],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2026年7月1日',
      type: 'ポスター · 口頭',
      title: 'Establishment of a chromatin structure-based method for evaluating non-genotoxic genome instability using ATAC-seq',
      authors: '<span class="me">Keigo YAMAKITA</span>、他7名',
      venue: '第53回日本毒性学会学術年会（大阪）',
      tags: ['ATAC-seq', 'クロマチン構造', '非遺伝毒性'],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2026年7月8日',
      type: 'ポスター',
      title: 'Chronic genomic stress induces elevated A-to-I RNA editing in transcripts associated with auxiliary DNA repair pathways',
      authors: 'Sujin SONG、<span class="me">Keigo YAMAKITA</span>、他5名',
      venue: '第27回日本RNA学会年会（兵庫）',
      tags: ['RNA editing', 'DNA repair'],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2026年6月25日',
      type: 'ポスター',
      title: 'クロマチンアクセシビリティ解析による非遺伝毒性ゲノム不安定性の評価指標の検討',
      authors: '<span class="me">山北 啓吾</span>、他7名',
      venue: '第19回日本エピジェネティクス研究会年会（千葉）',
      tags: ['ATAC-seq', 'クロマチン', 'エピゲノム'],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2025年11月22日',
      type: 'ポスター · 口頭',
      title: 'ATAC-seqを用いたクロマチン構造を基準とした高次ゲノム不安定性評価法の確立',
      authors: '<span class="me">山北 啓吾</span>、他7名',
      venue: '日本環境変異原ゲノム学会第54回大会（静岡）',
      tags: ['ATAC-seq', 'クロマチン'],
      link: 'https://uralab.wordpress.com/2025/11/26/1-12/',
    },
    {
      year: '2025年11月22日',
      type: 'ポスター',
      title: 'DNA損傷応答とイノシンRNA修飾の相互作用の解明',
      authors: 'SONG SUJIN、<span class="me">Keigo YAMAKITA</span>、他5名',
      venue: '日本環境変異原ゲノム学会第54回大会（静岡）',
      tags: [],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2025年11月22日',
      type: 'ポスター',
      title: 'DNA修復酵素RNaseH2機能不全によるDNA鎖切断を伴わない自然免疫応答メカニズムの解明',
      authors: '田中 陽菜、<span class="me">山北 啓吾</span>、他8名',
      venue: '日本環境変異原ゲノム学会第54回大会（静岡）',
      tags: [],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2025年7月',
      type: '口頭',
      title: 'クロマチン構造を指標とした高次ゲノム不安定性評価法の確立',
      authors: '<span class="me">山北 啓吾</span>',
      venue: '変異機構研究会 第36回「夏の学校」（東京）',
      tags: [],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2025年7月15日',
      type: 'ポスター · 口頭（英語）',
      title: 'Identification of the Novel Crosstalk Between DNA Damage Response and RNA Modifications',
      authors: 'SONG SUJIN, <span class="me">Keigo YAMAKITA</span>、他5名',
      venue: 'Summer School on Genome Stability 2025, Montpellier',
      tags: ['RNA editing', 'DNA repair'],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2024年12月7日',
      type: 'ポスター',
      title: 'ATAC-seqによるクロマチン構造変化を指標とした高次ゲノム不安定性評価',
      authors: '<span class="me">山北 啓吾</span>、他7名',
      venue: '日本環境変異原ゲノム学会第53回大会（岡山）',
      tags: ['ATAC-seq'],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2024年11月27日',
      type: 'ポスター',
      title: '化学物質に起因するエピジェネティック作用の双方向評価レポーター試験法の確立',
      authors: '山田 治人、<span class="me">山北 啓吾</span>、他6名',
      venue: '第47回日本分子生物学会年会（福岡）',
      tags: [],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2024年9月16日',
      type: '口頭（英語）',
      title: 'Gutenberg Workshop RNase H 2024: Structures, Functions and Disorders',
      authors: 'Kazuma Nakatani, Nao Terakoshi, <span class="me">Keigo YAMAKITA</span>、他10名',
      venue: 'Gutenberg Workshop RNase H 2024',
      tags: ['国際', '英語'],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2024年9月19日',
      type: 'ポスター · 口頭',
      title: 'DNA鎖切断に起因するインターフェロン応答における核酸センサー cGAS, IFI16の役割の探索',
      authors: '寺越 菜央、<span class="me">山北 啓吾</span>、他6名',
      venue: '第31回日本免疫毒性学会学術年会（兵庫）',
      tags: [],
      link: 'https://uralab.wordpress.com/conferences/',
    },
    {
      year: '2024年9月19日',
      type: 'ポスター',
      title: 'DNA修復の機能不全によるDNA鎖切断を伴わない自然免疫応答メカニズムの解明',
      authors: '田中 陽菜、<span class="me">山北 啓吾</span>、他8名',
      venue: '第31回日本免疫毒性学会学術年会（兵庫）',
      tags: [],
      link: 'https://uralab.wordpress.com/conferences/',
    },
  ],

  // ===========================
  // 受賞・表彰
  // ===========================
  awards: [
    {
      year: '2026年10月12日',
      type: '学会賞',
      title: 'Student and Early Career Investigator Best Abstract Award',
      org: 'Environmental Mutagenesis and Genomics Society (EMGS) 2026 Annual Meeting（オンライン）',
      desc: '',
      link: 'https://emgs-us.org/page/2026_EMGS',
    },
    {
      year: '2025',
      type: '学会賞',
      title: 'ベストプレゼンテーション賞',
      org: '日本環境変異原ゲノム学会第54回大会（静岡）',
      desc: '',
      link: 'https://uralab.wordpress.com/2025/11/26/1-12/',
    },
    {
      year: '2024',
      type: '表彰',
      title: '理学部後援会会長賞',
      org: '千葉大学 理学部後援会',
      desc: '2024年度 受賞',
    },
  ],

  // ===========================
  // 採択・奨学金
  // ===========================
  scholarships: [
    {
      year: '2025–2027',
      type: '奨学金',
      title: 'JASSO 第一種奨学金',
      org: '日本学生支援機構',
      desc: '2025年4月〜2027年3月 採用',
    },
    {
      year: '2023',
      type: '採択',
      title: 'キーエンス奨学金「がんばれ！日本の大学生 応援給付金」',
      org: '株式会社キーエンス',
      desc: '2023年度 採用',
    },
  ],

  // ===========================
  // スキル
  // ===========================
  skills: [
    {
      icon: '🧬',
      category: 'Biology / Wet Lab',
      items: ['細胞培養', 'ATAC-seq', 'PCR', '免疫染色', 'タンパク質精製'],
    },
    {
      icon: '🖥️',
      category: 'Bioinformatics',
      items: ['BWA / Bowtie2', 'SAMtools', 'BEDtools', 'MACS2', 'RNA-seq'],
    },
    {
      icon: '💻',
      category: 'Programming',
      items: ['Python', 'R', 'Bash / Shell', 'Java'],
    },
    {
      icon: '📊',
      category: 'Data Analysis',
      items: ['ggplot2', 'Jupyter'],
    },
  ],

  // ===========================
  // 制作物（解析ツール・アプリ）
  // ===========================
  works: [
    {
      year: '2026',
      title: 'BenchMate — 手袋のまま使えるラボタイマー（iOS / watchOS アプリ）',
      desc: 'ウェットラボ作業向けのタイマー・計算機・チェックリストアプリ。複数タイマーの同時実行、実験ごとのタイマー登録、希釈・モル濃度・PCRマスターミックス計算に対応し、手袋をしたままApple Watchで残り時間を確認できます。App Storeにて無料公開中。',
      tags: ['iOS', 'watchOS', 'Apple Watch', 'ウェットラボ'],
      page: '/benchmate/',
      links: [
        { label: 'App Store', href: 'https://apps.apple.com/jp/app/benchmate/id6819570337', external: true },
        { label: 'プライバシーポリシー', href: '/benchmate/privacy.html' },
        { label: 'お問い合わせ', href: '/contact/?app=benchmate' },
      ],
    },
    {
      year: '2026',
      title: '訪花ログ — 花と昆虫の観察記録アプリ（iOS アプリ）',
      desc: '花を訪れる昆虫の観察を記録するアプリ。写真・場所・日時・花や虫の名前・行動を記録し、端末内の画像認識で昆虫の分類候補を表示します。記録はCSVで書き出せます。',
      tags: ['iOS', '自然観察', '訪花昆虫'],
      page: '/houkalog/',
      links: [
        { label: 'App Store', href: 'https://apps.apple.com/jp/app/id6818555257', external: true },
        { label: 'プライバシーポリシー', href: '/houkalog/privacy.html' },
        { label: 'お問い合わせ', href: '/contact/?app=houkalog' },
      ],
    },
    {
      year: '2026',
      title: '1日1本 — 新着論文を1日1本届けるアプリ（iOS アプリ）',
      desc: '登録したキーワードに合う新着論文の要旨を、PubMed と bioRxiv から1日1本だけ届けるアプリ。合わない論文は差し替えでき、要旨はiOSの翻訳機能で読めます。',
      tags: ['iOS', 'PubMed', 'bioRxiv', '論文'],
      page: '/paperaday/',
      links: [
        { label: 'App Store', href: 'https://apps.apple.com/jp/app/id6820352554', external: true },
        { label: 'プライバシーポリシー', href: '/paperaday/privacy.html' },
        { label: 'お問い合わせ', href: '/contact/?app=paperaday' },
      ],
    },
  ],

  // ===========================
  // 資格・免許
  // ===========================
  licenses: [
    {
      year: '2025',
      title: '中学校教諭一種免許状（理科）',
      org: '文部科学省',
    },
    {
      year: '2025',
      title: '高等学校教諭一種免許状（理科）',
      org: '文部科学省',
    },
  ],

  // ===========================
  // 連絡先
  // ===========================
  contact: [
    { icon: '✉', label: 'Email', sub: 'k5ykrennraku{at}gmail.com', email: ['k5ykrennraku', 'gmail.com'] },
    { icon: '💼', label: 'LinkedIn', sub: 'keigoyamakita1024', href: 'https://www.linkedin.com/in/keigoyamakita1024/' },
    { icon: '🐙', label: 'GitHub', sub: '@keigoyamakita', href: 'https://github.com/keigoyamakita' },
    { icon: '🔬', label: '所属研究室', sub: 'クロマチン代謝制御研究室', href: 'https://uralab.wordpress.com' },
  ],

};
