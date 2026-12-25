import { PRICE_ROWS } from "./studios";
import { STORE_GUIDE, type StoreProfile } from "./store-guide";

export type JaStoreId = "osaka" | "kyoto" | "shibuya" | "shinjuku";

export type Faq = { q: string; a: string };

export type JaStore = {
  id: JaStoreId;
  label: string;
  area: string;
  heading: string;
  lead: string;
  title: string;
  description: string;
  /** 掲載できる住所がない店舗は null（大阪店は掲載可否を確認中） */
  address: {
    postalCode: string;
    region: string;
    locality: string;
    street: string;
  } | null;
  addressNote: string;
  /** 毎日営業と確認できている店舗だけ true */
  openDaily: boolean;
  visitNote: string;
  payments: string;
  facilities: string;
  languages: string;
  points: string[];
  imageAlt: string;
  faqs: Faq[];
  guide: StoreProfile;
};

function guide(id: JaStoreId): StoreProfile {
  const store = STORE_GUIDE.find((item) => item.id === id);
  if (!store) throw new Error(`Store ${id} is missing from store-guide.ts`);
  return store;
}

const CARD_PAYMENTS = "Visa・Mastercard・AMEX・各種電子決済";

const WALK_IN_ANSWER =
  "はい、ご予約は不要です。11:00〜21:00のあいだに直接お越しください。混み合う時間はお待ちいただくことがあります。";
const SAME_DAY_ANSWER =
  "小さなデザインは、短時間・1回の施術で仕上がるものがあります。大きなデザインは丸一日、または複数回かかる場合があります。所要時間はデザイン・サイズ・入れる場所を見て店頭でお伝えします。";
const AGE_ANSWER = "18歳未満の方への施術はお断りしています。";

export const JA_STORES: JaStore[] = [
  {
    id: "osaka",
    label: "大阪店",
    area: "大阪・心斎橋エリア",
    heading: "大阪・心斎橋で、予約なしのタトゥー。",
    lead: "買い物の合間のワンポイントから、一日かけて仕上げる和柄まで。プライベートブースで、日本人の彫師が担当します。",
    title: "大阪・心斎橋のタトゥースタジオ｜予約不要・当日施術 大阪店",
    description:
      "大阪・心斎橋エリアのタトゥースタジオ。予約不要、当日来店・当日施術。プライベートブースに日本人彫師が毎日常駐し、はじめてのワンポイントから和柄まで相談できます。11:00〜21:00、年中無休。",
    address: null,
    addressNote:
      "詳しい住所は、WhatsAppまたはInstagramのDMでご案内しています。",
    openDaily: true,
    visitNote:
      "最終受付と当日の空き状況は、WhatsAppまたはInstagramでご確認いただけます。",
    payments: CARD_PAYMENTS,
    facilities: "プライベートブース",
    languages: "日本語・英語",
    points: [
      "プライベートブースなので、周りを気にせず施術を受けられます。",
      "日本人の彫師が毎日常駐。細い線のデザインから和柄まで相談できます。",
      "短時間のワンポイントから、一日がけの施術まで対応します。",
    ],
    imageAlt: "前腕に入った龍のタトゥー",
    faqs: [
      { q: "大阪店は予約なしで行けますか？", a: WALK_IN_ANSWER },
      {
        q: "大阪店の場所はどこですか？",
        a: "心斎橋エリアにあります。詳しい住所はWhatsAppまたはInstagramのDMでご案内しますので、ご来店前にメッセージをお送りください。",
      },
      { q: "その日のうちに仕上がりますか？", a: SAME_DAY_ANSWER },
      {
        q: "支払い方法は何が使えますか？",
        a: "カード（Visa・Mastercard・AMEX）と各種電子決済をご利用いただけます。",
      },
      { q: "年齢制限はありますか？", a: AGE_ANSWER },
    ],
    guide: guide("osaka"),
  },
  {
    id: "kyoto",
    label: "京都店",
    area: "京都市下京区",
    heading: "京都・河原町で、予約なしのタトゥー。",
    lead: "桜、龍、波、漢字。日本の図柄を、京都で肌に残す。3つのブースに、日本人の彫師が毎日出勤しています。",
    title: "京都・河原町のタトゥースタジオ｜予約不要・当日施術 京都店",
    description:
      "京都市下京区、河原町会館401のタトゥースタジオ。予約不要、当日来店・当日施術。3ブースに日本人彫師が毎日出勤し、桜や龍などの和柄からワンポイントまで相談できます。11:00〜21:00、年中無休。",
    address: {
      postalCode: "600-8018",
      region: "京都府",
      locality: "京都市下京区",
      street: "市之町253-1 河原町会館401",
    },
    addressNote: "",
    openDaily: true,
    visitNote: "",
    payments: CARD_PAYMENTS,
    facilities: "3ブース",
    languages: "日本語・英語",
    points: [
      "ブースは3つ。日本人の彫師が毎日出勤しています。",
      "桜・龍・波・漢字など、日本の図柄を相談できます。",
      "ワンポイントから、ご希望に合わせたサイズまで提案します。",
    ],
    imageAlt: "鳥居と桜を背景にした、腕の和柄タトゥー",
    faqs: [
      { q: "京都店は予約なしで行けますか？", a: WALK_IN_ANSWER },
      {
        q: "京都店の場所はどこですか？",
        a: "京都市下京区市之町253-1、河原町会館の401号室です。このページの地図から、Googleマップで道順を確認できます。",
      },
      { q: "その日のうちに仕上がりますか？", a: SAME_DAY_ANSWER },
      {
        q: "支払い方法は何が使えますか？",
        a: "カード（Visa・Mastercard・AMEX）と各種電子決済をご利用いただけます。",
      },
      { q: "年齢制限はありますか？", a: AGE_ANSWER },
    ],
    guide: guide("kyoto"),
  },
  {
    id: "shibuya",
    label: "渋谷店",
    area: "東京・渋谷",
    heading: "東京・渋谷で、予約なしのタトゥー。",
    lead: "思い立った日に、渋谷で。デザインが決まっていなくても、店頭で相談しながら決められます。",
    title: "渋谷のタトゥースタジオ｜予約不要・当日施術 渋谷店",
    description:
      "東京都渋谷区渋谷1丁目、グローリア宮益坂のタトゥースタジオ。予約不要、当日来店・当日施術。はじめてのワンポイントも、店頭で相談しながらデザインを決められます。営業時間は11:00〜21:00。",
    address: {
      postalCode: "150-0002",
      region: "東京都",
      locality: "渋谷区",
      street: "渋谷1-8-5 グローリア宮益坂303",
    },
    addressNote: "",
    openDaily: false,
    visitNote: "",
    payments: "",
    facilities: "",
    languages: "",
    points: [
      "予約は不要です。営業時間内に直接お越しください。",
      "デザイン・サイズ・入れる場所は、施術の前に店頭で相談して決めます。",
      "料金は4店舗共通。サイズごとの価格帯で確認できます。",
    ],
    imageAlt: "施術用の椅子と龍の下絵があるスタジオのイメージ",
    faqs: [
      { q: "渋谷店は予約なしで行けますか？", a: WALK_IN_ANSWER },
      {
        q: "渋谷店の場所はどこですか？",
        a: "東京都渋谷区渋谷1-8-5、グローリア宮益坂の303号室です。このページの地図から、Googleマップで道順を確認できます。",
      },
      { q: "その日のうちに仕上がりますか？", a: SAME_DAY_ANSWER },
      {
        q: "支払い方法や年齢の条件はありますか？",
        a: "ご来店前に、WhatsAppで店舗へご確認ください。",
      },
    ],
    guide: guide("shibuya"),
  },
  {
    id: "shinjuku",
    label: "新宿店",
    area: "東京・新宿 歌舞伎町",
    heading: "東京・新宿で、予約なしのタトゥー。",
    lead: "歌舞伎町2丁目、大喜ビルの2階。デザインが決まっていなくても、店頭で相談しながら決められます。",
    title: "新宿・歌舞伎町のタトゥースタジオ｜予約不要 新宿店",
    description:
      "東京都新宿区歌舞伎町2丁目、大喜ビル2階のタトゥースタジオ。予約不要で、はじめてのワンポイントも相談しながらデザインを決められます。ご来店前にWhatsAppまたはInstagramで営業状況をご確認ください。",
    address: {
      postalCode: "160-0021",
      region: "東京都",
      locality: "新宿区",
      street: "歌舞伎町2-45-7 大喜ビル2F",
    },
    addressNote: "",
    openDaily: false,
    visitNote:
      "ご来店前に、WhatsAppまたはInstagramで営業状況をご確認ください。",
    payments: "",
    facilities: "",
    languages: "",
    points: [
      "予約は不要です。営業状況をご確認のうえ、直接お越しください。",
      "デザイン・サイズ・入れる場所は、施術の前に店頭で相談して決めます。",
      "料金は4店舗共通。サイズごとの価格帯で確認できます。",
    ],
    imageAlt: "窓から街の明かりが見えるスタジオのイメージ",
    faqs: [
      {
        q: "新宿店は予約なしで行けますか？",
        a: "ご予約は不要です。ご来店前に、WhatsAppまたはInstagramで当日の営業状況をご確認ください。",
      },
      {
        q: "新宿店の場所はどこですか？",
        a: "東京都新宿区歌舞伎町2-45-7、大喜ビルの2階です。このページの地図から、Googleマップで道順を確認できます。",
      },
      { q: "その日のうちに仕上がりますか？", a: SAME_DAY_ANSWER },
      {
        q: "支払い方法や年齢の条件はありますか？",
        a: "ご来店前に、WhatsAppまたはInstagramで店舗へご確認ください。",
      },
    ],
    guide: guide("shinjuku"),
  },
];

export function jaStore(id: JaStoreId): JaStore {
  const store = JA_STORES.find((item) => item.id === id);
  if (!store) throw new Error(`Store ${id} is missing from ja.ts`);
  return store;
}

export function jaAddressLine(store: JaStore): string {
  if (!store.address) return "";
  const { postalCode, region, locality, street } = store.address;
  return `〒${postalCode} ${region}${locality}${street}`;
}

const JA_SIZES: Record<
  (typeof PRICE_ROWS)[number]["name"],
  { name: string; size: string; width: number; height: number }
> = {
  "One point": { name: "ワンポイント", size: "3cmまで", width: 3, height: 3 },
  "Card size": { name: "カードサイズ", size: "約8×5cm", width: 8, height: 5 },
  "Postcard size": {
    name: "はがきサイズ",
    size: "約10×15cm",
    width: 10,
    height: 15,
  },
  "B5 size": { name: "B5サイズ", size: "約18×25cm", width: 18, height: 25 },
  "A4 size": { name: "A4サイズ", size: "約21×30cm", width: 21, height: 30 },
};

/** 料金は国内外共通。studios.ts の PRICE_ROWS を直せば、英語・日本語の両方に反映される。 */
export const JA_PRICES = PRICE_ROWS.map((row) => ({
  ...JA_SIZES[row.name],
  price: row.price.replace(" – ", "〜").replace(" and up", "〜"),
}));

export const JA_FAQS: Faq[] = [
  {
    q: "予約なしで行っても大丈夫ですか？",
    a: "はい、ご予約は不要です。11:00〜21:00のあいだに直接お越しください。混み合う時間はお待ちいただくことがあります。新宿店は、ご来店前に営業状況をご確認ください。",
  },
  {
    q: "はじめてのタトゥーでも相談できますか？",
    a: "もちろんです。小さなワンポイントも歓迎しています。デザインや施術の進め方、不安なことを、施術の前に店頭でご相談ください。",
  },
  { q: "その日のうちに仕上がりますか？", a: SAME_DAY_ANSWER },
  {
    q: "料金はどのように決まりますか？",
    a: "サイズごとの価格帯を4店舗共通で設けています。表示は税込です。オリジナルデザインや大きな作品は、ご相談のうえでお見積もりします。",
  },
  {
    q: "デザインの持ち込みはできますか？",
    a: "はい。参考画像と、ご希望のサイズ・入れる場所をお伝えください。彫師がデザインと調整点をご相談します。",
  },
  {
    q: "カードや電子決済は使えますか？",
    a: "大阪店・京都店では、カード（Visa・Mastercard・AMEX）と各種電子決済をご利用いただけます。渋谷店・新宿店は、店舗へご確認ください。",
  },
  {
    q: "年齢制限はありますか？",
    a: "大阪店・京都店では、18歳未満の方への施術をお断りしています。渋谷店・新宿店は、店舗へご確認ください。",
  },
  {
    q: "施術後のケアは教えてもらえますか？",
    a: "はい。保護のしかた、洗い方、保湿について、お帰りの前に彫師がご説明します。入浴や運動の予定がある方は、その場でお尋ねください。",
  },
];
