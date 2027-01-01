export const portfolio = {
  name: {
    family: "鶴巻",
    given: "敬大",
  },
  nameEn: "Takahiro Tsurumaki",
  role: "AI Researcher / Software Engineer",
  statement: "研究から、使える AI プロダクトへ。",
  introduction:
    "2026年9月に東北大学大学院を修了し、現在は理化学研究所（RIKEN）に所属しています。MLLM の Visual Reasoning を中心に、マルチモーダルモデルが視覚情報を使って推論する能力を研究しています。",
  links: [
    { label: "GitHub", href: "https://github.com/takah1r0jp" },
    { label: "Qiita", href: "https://qiita.com/takah1r0_tt" },
    { label: "X", href: "https://x.com/TCvlab78380" },
  ],
  projects: [
    {
      number: "01",
      title: "産業用画像異常検知システム",
      eyebrow: "Research / MLLM",
      image: "/project-thumbnails/anomaly-detection.png",
      imageAlt: "MLLMを用いた製品画像異常検知システムの処理フロー図",
      imageClassName: "project-media--diagram",
      summary: "製品画像に含まれる論理的異常を対象に、MLLM を活用した異常検知手法を研究・実装しています。",
      details: [
        ["課題", "十分な異常データを用意しにくい製造現場の検査"],
        ["担当", "研究、手法設計、実装、評価、デモアプリケーション開発"],
        ["技術", "Python / PyTorch / MLLM / VQA / Prompt Engineering"],
      ],
      links: [{ label: "GitHub", href: "https://github.com/takah1r0jp/LLM4AD" }],
      className: "project-card--feature",
    },
    {
      number: "02",
      title: "norun",
      eyebrow: "Product / Hackathon",
      image: "/project-thumbnails/norun.png",
      imageAlt: "旅行プランAI norun が生成した京都旅行プランの画面",
      imageClassName: "project-media--product",
      summary: "旅行の希望に合わせてプランを提案し、部分的な再生成にも対応する旅行プラン AI です。",
      details: [
        ["課題", "曖昧で変化しやすい旅行の希望を、柔軟なプランへ変換すること"],
        ["担当", "LLM を用いるプラン生成のアルゴリズム設計・実装"],
        ["成果", "PKSHA HACKATHON 2025 A日程 最優秀賞"],
      ],
      links: [],
      className: "project-card--secondary",
    },
  ],
  skills: {
    "AI / ML": ["Python", "PyTorch", "MLLM", "VQA", "Tool Calling", "OpenCV"],
    Web: ["TypeScript", "Next.js", "Ruby", "Ruby on Rails", "FastAPI", "Tailwind CSS", "Streamlit"],
    Infra: ["AWS", "GCP", "Railway", "Vercel", "Docker"],
  },
  timeline: [
    { period: "2024 — Now", title: "東北大学大学院 情報科学研究科", description: "MLLM を用いた製品画像の異常検知を研究。" },
    { period: "2025", title: "PKSHA HACKATHON 2025 A日程 最優秀賞", description: "旅行プラン AI「norun」のアルゴリズム設計・実装を担当。" },
    { period: "2025", title: "MIRU 2025 ポスター発表", description: "大規模言語モデルを用いたプログラム自動生成による論理的異常の画像検知。" },
    { period: "2024", title: "東北大学 工学部を早期卒業", description: "機械知能・航空工学科を 3.5 年で早期卒業。" },
  ],
} as const
