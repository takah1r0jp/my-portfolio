export type BookCategory =
  | "小説"
  | "健康・医学"
  | "自己啓発"
  | "歴史"
  | "技術"
  | "仕事術"
  | "学術・研究"
  | "教養・人文"
  | "心理・行動"

export type ReadingStatus = "read" | "reading"

export type Book = {
  id: string
  title: string
  author: string | null
  publisher: string | null
  category: BookCategory
  status: ReadingStatus
  cover: string | null
  summary?: string
  reflection?: string
  sourceUrl?: string
}

export const books: Book[] = [
  {
    id: "die-with-zero",
    title: "DIE WITH ZERO 人生が豊かになりすぎる究極のルール",
    author: "ビル・パーキンス",
    publisher: "ダイヤモンド社",
    category: "自己啓発",
    status: "read",
    cover: null,
    summary: "お金を経験や思い出に変えることを重視し、今しかできないことへ時間と資産を使う考え方を示す。",
    reflection:
      "若い今の自分の経験に投資する優先度を上げようと思った。また、「今しかできないか」を人生の判断軸に取り入れようと思った。",
    sourceUrl: "https://www.diamond.co.jp/book/9784478109687.html",
  },
  {
    id: "motazarumono-no-senryaku",
    title: "持たざる者の戦略 エンジニアがやっている努力を超えた行動設計",
    author: "牛尾 剛",
    publisher: "朝日新聞出版",
    category: "仕事術",
    status: "read",
    cover: null,
    summary: "努力を根性だけに頼らず、仕組みや行動の設計で成果につなげる考え方を学べる。",
    reflection:
      "牛尾さんの考え方から学ぶことが多かった。指令書メモをすぐに実践し、2か月以上続けている。これからやることを書いてから行動すると、シングルタスクを保ち、タスク切り替えのコストを抑えられるので、作業効率が上がった。タスクの優先度の考え方も身につき、とても役立っている。",
    sourceUrl: "https://publications.asahi.com/product/26139.html",
  },
  {
    id: "essentialism",
    title: "エッセンシャル思考",
    author: "グレッグ・マキューン",
    publisher: "かんき出版",
    category: "自己啓発",
    status: "read",
    cover: null,
  },
  {
    id: "shikou-no-seirigaku",
    title: "思考の整理学",
    author: "外山 滋比古",
    publisher: "筑摩書房",
    category: "教養・人文",
    status: "read",
    cover: null,
  },
  {
    id: "smartphone-brain",
    title: "スマホ脳",
    author: "アンデシュ・ハンセン",
    publisher: "新潮社",
    category: "健康・医学",
    status: "read",
    cover: null,
  },
  {
    id: "world-class-engineer-thinking",
    title: "世界一流エンジニアの思考法",
    author: "牛尾 剛",
    publisher: "文藝春秋",
    category: "技術",
    status: "read",
    cover: null,
  },
  {
    id: "ai-as-subordinate",
    title: "部下としてのAI 世界一流エンジニアの進化術",
    author: "牛尾 剛",
    publisher: "文藝春秋",
    category: "技術",
    status: "read",
    cover: null,
  },
  {
    id: "why-work-never-ends",
    title: "なぜ、あなたの仕事は終わらないのか スピードは最強の武器である",
    author: "中島 聡",
    publisher: "文響社",
    category: "仕事術",
    status: "read",
    cover: null,
  },
  {
    id: "just-finish-it",
    title: "おい、とりあえず終わらせろ そうすれば「動けない自分」が変わるから",
    author: "nwiizo（ぬうぃぞう）",
    publisher: "ダイヤモンド社",
    category: "仕事術",
    status: "read",
    cover: null,
    sourceUrl: "https://www.diamond.co.jp/book/9784478124192.html",
  },
  {
    id: "willpower-instinct",
    title: "スタンフォードの自分を変える教室",
    author: "ケリー・マクゴニガル",
    publisher: "大和書房",
    category: "心理・行動",
    status: "read",
    cover: null,
  },
  {
    id: "issue-driven",
    title: "イシューからはじめよ",
    author: "安宅 和人",
    publisher: "英治出版",
    category: "仕事術",
    status: "read",
    cover: null,
  },
  {
    id: "kurushikatta-toki-no-hanashi",
    title: "苦しかったときの話をしようか",
    author: "森岡 毅",
    publisher: "ダイヤモンド社",
    category: "自己啓発",
    status: "read",
    cover: null,
  },
  {
    id: "academic-writing-textbook",
    title: "まったく新しいアカデミック・ライティングの教科書",
    author: "阿部 幸大",
    publisher: "光文社",
    category: "学術・研究",
    status: "read",
    cover: null,
    sourceUrl: "https://books.kobunsha.com/book/b10125593.html",
  },
  ...[
    "PK",
    "グラスホッパー",
    "AX",
    "死神の精度",
    "オーデュボンの祈り",
    "クジラアタマの王様",
    "ホワイトラビット",
    "ゴールデンスランバー",
    "砂漠",
  ].map((title) => ({
    id: `isaka-${title.toLowerCase().replaceAll(" ", "-")}`,
    title,
    author: "伊坂 幸太郎",
    publisher: null,
    category: "小説" as const,
    status: "read" as const,
    cover: null,
  })),
  {
    id: "kimi-no-suizou-wo-tabetai",
    title: "君の膵臓をたべたい",
    author: "住野 よる",
    publisher: null,
    category: "小説",
    status: "read",
    cover: null,
  },
  {
    id: "ano-sensou-wa-nandattanoka",
    title: "あの戦争は何だったのか",
    author: "保阪 正康",
    publisher: null,
    category: "歴史",
    status: "read",
    cover: null,
  },
  {
    id: "readable-code",
    title: "リーダブルコード",
    author: "ダスティン・ボズウェル、トレバー・フォシェ",
    publisher: "オライリー・ジャパン",
    category: "技術",
    status: "read",
    cover: null,
  },
  {
    id: "four-thousand-weeks",
    title: "限りある時間の使い方",
    author: "オリバー・バークマン",
    publisher: "かんき出版",
    category: "自己啓発",
    status: "read",
    cover: null,
  },
  {
    id: "deep-learning-image-recognition",
    title: "深層学習による画像認識の基礎",
    author: "菅沼 雅徳",
    publisher: "オーム社",
    category: "技術",
    status: "read",
    cover: null,
  },
  {
    id: "shushoku-no-shikouhou",
    title: "転職の思考法",
    author: "北野 唯我",
    publisher: null,
    category: "仕事術",
    status: "reading",
    cover: null,
  },
  {
    id: "fast-and-slow-1",
    title: "ファスト＆スロー（上）",
    author: "ダニエル・カーネマン",
    publisher: null,
    category: "心理・行動",
    status: "reading",
    cover: null,
  },
  {
    id: "hima-to-taikutsu-no-rinrigaku",
    title: "暇と退屈の倫理学",
    author: "國分 功一郎",
    publisher: null,
    category: "教養・人文",
    status: "reading",
    cover: null,
  },
  {
    id: "how-to-solve-it",
    title: "いかにして問題を解くか",
    author: "G. ポリア",
    publisher: null,
    category: "学術・研究",
    status: "reading",
    cover: null,
  },
  {
    id: "top-five-percent-emotion-book",
    title: "トップ5％社員の感情に振り回されない習慣",
    author: "越川 慎司",
    publisher: "ディスカヴァー・トゥエンティワン",
    category: "仕事術",
    status: "reading",
    cover: null,
    sourceUrl: "https://d21.co.jp/book/detail/978-4-7993-3353-2",
  },
]
