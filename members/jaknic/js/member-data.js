const MEMBER = {
  name: "弱肉定食",
  kana: "じゃくにくていしょく",
  roman: "Jakuniku Teishoku",
  role: "イラスト",
  circles: [
    { id: "dogfood-bbq", name: "ドッグフードでBBQ", label: "個人サークル", role: "主宰" },
    { id: "tail-tale", name: "ている×ている", label: "参加サークル", role: "イラスト担当", url: "https://tail-tale.github.io/official/", listed: false }
  ],
  avatar: "images/avatar.webp",
  kv: "images/IMG_7522.webp",
  kicker: "Illustration",
  lead: ["「かわいい」をふわりと描く"],
  links: [
    { label: "X",      handle: "@jacknic_65", url: "https://x.com/jacknic_65" },
    { label: "Skeb",   handle: "@jacknic_65", url: "https://skeb.jp/@jacknic_65" },
    { label: "Pixiv",  handle: "53501141",    url: "https://www.pixiv.net/users/53501141" }
  ]
};

// 新しい順
const WORKS = [
  {
    id: "perseid",
    circle: "tail-tale",
    title: "Perseid.",
    kana: "ペルシード",
    type: "ノベルゲーム",
    year: "2026",
    role: "イラスト",
    image: "shared/perseid_thumb.jpg",
    text: "流星群の夜に宇宙人へ呼びかけた少年と、宇宙人と友だちになりたい少女の、ひと夏の物語。\nている×ているの新作ノベルゲームで、スチルイラストを担当しています。",
    credits: "企画・システム　七咲凪 ／ イラスト　弱肉定食 ／ シナリオ　かみしろ",
    link: { label: "特設ページを見る", url: "https://tail-tale.github.io/perseid/" }
  },
  {
    id: "magical-swap",
    circle: "dogfood-bbq",
    title: "magical swap",
    kana: "",
    type: "イラスト集",
    year: "2026",
    role: "イラスト",
    image: "images/magical-swap.webp",
    text: "コミックマーケット108にて頒布。",
    credits: "",
    link: null
  },
  {
    id: "tail-by-tale",
    circle: "tail-tale",
    title: "ているばいている -Tail by Tale-",
    kana: "",
    type: "イラスト集",
    year: "2025",
    role: "イラスト",
    image: "shared/33.png",
    text: "ている×ているのイラスト集。ケモミミの女の子たちを中心に、ふわふわとした日常の空気をまとめた一冊です。イラストを担当しました。",
    credits: "",
    link: null
  }
];

// 新しい順
const GALLERY = [
  { src: "images/IMG_8221.webp" },
  { src: "images/IMG_8219.webp" },
  { src: "images/IMG_8026.webp" },
  { src: "images/IMG_7881.webp" },
  { src: "images/IMG_7522.webp" },
  { src: "images/IMG_7483.webp" },
  { src: "images/IMG_7444.webp" },
  { src: "images/IMG_6890.webp" },
  { src: "images/IMG_6859.webp" },
  { src: "images/illust66.webp" }
];

const PROFILE = {
  bio: [
    "同人サークル「ている×ている」ではイラストを担当しています。",
    "個人サークル「ドッグフードでBBQ」でも創作をしています。",
    "淡い色彩と繊細な線で、光や、言葉になる前の気持ちを描くのが好きです。ノベルゲーム『Perseid.』ではスチルイラストを制作するなど、伝わる絵作りを心がけています。",
    "ケモしっぽとメイド服が好き。"
  ],
  history: [
    { date: "2026.10", text: "新作ノベルゲーム『Perseid.』を発表（イラスト）" },
    { date: "2026.08", text: "コミックマーケット108 に参加、『magical swap』を発行（ドッグフードでBBQ）" },
    { date: "2025.12", text: "コミックマーケット107 に参加、イラスト集『ているばいている -Tail by Tale-』を発行（ている×ている）" },
    { date: "2025",    text: "サークル「ている×ている」の活動を開始" }
  ],
  commission: {
    text: "イラストのご依頼はSkebで受け付けています。受付状況はSkebのページでご確認ください。その他のご相談はXのDMへどうぞ。",
    link: { label: "Skebを見る", url: "https://skeb.jp/@jacknic_65" }
  },
  tools: { items: ["CLIP STUDIO PAINT"] }
};
