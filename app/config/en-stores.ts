import { jaStore, type JaStore, type JaStoreId } from "./ja";

/**
 * 店舗ページの英語版。日本語版（ja.ts）と海外向けページ（studios.ts / store-guide.ts）で
 * 掲載済みの情報だけを英語にしている。未確認の項目は日本語版と同じく空にする。
 */
export const STORE_IDS: JaStoreId[] = [
  "osaka",
  "kyoto",
  "shibuya",
  "shinjuku",
];

const CARD_PAYMENTS = "Visa, Mastercard, AMEX and electronic payments";

const WALK_IN_ANSWER =
  "Yes. No appointment is needed. Come straight to the studio between 11:00 and 21:00. You may need to wait when it is busy.";
const SAME_DAY_ANSWER =
  "Some small designs are finished in one short session. Larger designs can take a full day or several visits. The studio will tell you how long yours takes after looking at the design, size and placement.";
const AGE_ANSWER = "We do not tattoo anyone under 18.";
const PAYMENT_ANSWER =
  "You can pay by card (Visa, Mastercard, AMEX) or electronic payment.";

type EnText = Omit<JaStore, "id" | "openDaily" | "guide" | "area">;

const TEXT: Record<JaStoreId, EnText> = {
  osaka: {
    label: "Osaka",
    heading: "Walk-in tattoos in Shinsaibashi, Osaka.",
    lead: "From a small piece between shops to a full-day Japanese motif. A Japanese artist tattoos you in a private booth.",
    title: "Walk-in tattoo studio in Shinsaibashi, Osaka | Same day",
    description:
      "A walk-in tattoo studio in the Shinsaibashi area of Osaka. No appointment needed. Private booths, Japanese artists on duty daily, consultations in English. Open daily, 11:00–21:00.",
    address: null,
    addressNote: "The exact address is sent by WhatsApp or Instagram DM.",
    visitNote:
      "Ask on WhatsApp or Instagram about last admission and same-day availability.",
    payments: CARD_PAYMENTS,
    facilities: "Private booths",
    languages: "English and Japanese",
    points: [
      "You are tattooed in a private booth, away from other guests.",
      "Japanese artists are on duty daily, for fine line and traditional Japanese work.",
      "Choose anything from a short one-point piece to a full-day session.",
    ],
    imageAlt: "A Japanese dragon tattoo on a forearm",
    faqs: [
      { q: "Can I walk in to the Osaka studio?", a: WALK_IN_ANSWER },
      {
        q: "Where is the Osaka studio?",
        a: "It is in the Shinsaibashi area. Send a message before you visit and we will reply with the exact address by WhatsApp or Instagram DM.",
      },
      { q: "Can my tattoo be finished the same day?", a: SAME_DAY_ANSWER },
      { q: "How can I pay?", a: PAYMENT_ANSWER },
      { q: "Is there an age limit?", a: AGE_ANSWER },
    ],
  },
  kyoto: {
    label: "Kyoto",
    heading: "Walk-in tattoos in Kawaramachi, Kyoto.",
    lead: "Sakura, dragon, wave, kanji. Take a Japanese motif home from Kyoto. Japanese artists work daily across three booths.",
    title: "Walk-in tattoo studio in Kawaramachi, Kyoto | Same day",
    description:
      "A walk-in tattoo studio at Kawaramachi Kaikan 401, Shimogyo-ku, Kyoto. No appointment needed. Three booths, Japanese artists on duty daily, consultations in English. Open daily, 11:00–21:00.",
    address: {
      postalCode: "600-8018",
      region: "Kyoto",
      locality: "Shimogyo-ku, Kyoto",
      street: "401, Kawaramachi Kaikan, 253-1 Ichinomachi",
    },
    addressNote: "",
    visitNote: "",
    payments: CARD_PAYMENTS,
    facilities: "Three booths",
    languages: "English and Japanese",
    points: [
      "There are three booths, with Japanese artists on duty daily.",
      "Ask about Japanese motifs, including sakura, dragon, wave and kanji.",
      "Choose a one-point piece or a larger size that suits you.",
    ],
    imageAlt: "A cherry-blossom tattoo on an arm, with a torii behind",
    faqs: [
      { q: "Can I walk in to the Kyoto studio?", a: WALK_IN_ANSWER },
      {
        q: "Where is the Kyoto studio?",
        a: "Room 401, Kawaramachi Kaikan, 253-1 Ichinomachi, Shimogyo-ku, Kyoto. Use the map on this page to open directions in Google Maps.",
      },
      { q: "Can my tattoo be finished the same day?", a: SAME_DAY_ANSWER },
      { q: "How can I pay?", a: PAYMENT_ANSWER },
      { q: "Is there an age limit?", a: AGE_ANSWER },
    ],
  },
  shibuya: {
    label: "Shibuya",
    heading: "Walk-in tattoos in Shibuya, Tokyo.",
    lead: "Come on the day you feel like it. If you have not settled on a design, you can work it out with us at the studio.",
    title: "Walk-in tattoo studio in Shibuya, Tokyo | Same day",
    description:
      "A walk-in tattoo studio at Gloria Miyamasuzaka, 1-8-5 Shibuya, Tokyo. No appointment needed. First tattoos are welcome, and you can choose your design at the studio. Open 11:00–21:00.",
    address: {
      postalCode: "150-0002",
      region: "Tokyo",
      locality: "Shibuya-ku",
      street: "Gloria Miyamasuzaka 303, 1-8-5 Shibuya",
    },
    addressNote: "",
    visitNote: "",
    payments: "",
    facilities: "",
    languages: "",
    points: [
      "No appointment is needed. Come straight to the studio during opening hours.",
      "You settle the design, size and placement at the studio before we start.",
      "All four studios share one price list, set by size.",
    ],
    imageAlt: "A tattoo chair and a dragon drawing in a studio",
    faqs: [
      { q: "Can I walk in to the Shibuya studio?", a: WALK_IN_ANSWER },
      {
        q: "Where is the Shibuya studio?",
        a: "Room 303, Gloria Miyamasuzaka, 1-8-5 Shibuya, Shibuya-ku, Tokyo. Use the map on this page to open directions in Google Maps.",
      },
      { q: "Can my tattoo be finished the same day?", a: SAME_DAY_ANSWER },
      {
        q: "How can I pay, and is there an age limit?",
        a: "Please ask the studio on WhatsApp before you visit.",
      },
    ],
  },
  shinjuku: {
    label: "Shinjuku",
    heading: "Walk-in tattoos in Shinjuku, Tokyo.",
    lead: "On the second floor of 大喜ビル in Kabukicho 2-chome. If you have not settled on a design, you can work it out with us at the studio.",
    title: "Walk-in tattoo studio in Kabukicho, Shinjuku, Tokyo",
    description:
      "A walk-in tattoo studio in Kabukicho, Shinjuku, Tokyo. No appointment needed. First tattoos are welcome. Please check on WhatsApp or Instagram that the studio is open before you visit.",
    address: {
      postalCode: "160-0021",
      region: "Tokyo",
      locality: "Shinjuku-ku",
      street: "2F, 大喜ビル, 2-45-7 Kabukicho",
    },
    addressNote: "",
    visitNote:
      "Please check on WhatsApp or Instagram that the studio is open before you visit.",
    payments: "",
    facilities: "",
    languages: "",
    points: [
      "No appointment is needed. Check that the studio is open before you come.",
      "You settle the design, size and placement at the studio before we start.",
      "All four studios share one price list, set by size.",
    ],
    imageAlt: "A tattoo chair beside a window with city lights",
    faqs: [
      {
        q: "Can I walk in to the Shinjuku studio?",
        a: "No appointment is needed. Before you visit, please check on WhatsApp or Instagram that the studio is open that day.",
      },
      {
        q: "Where is the Shinjuku studio?",
        a: "2F, 大喜ビル, 2-45-7 Kabukicho, Shinjuku-ku, Tokyo. Use the map on this page to open directions in Google Maps.",
      },
      { q: "Can my tattoo be finished the same day?", a: SAME_DAY_ANSWER },
      {
        q: "How can I pay, and is there an age limit?",
        a: "Please ask the studio on WhatsApp or Instagram before you visit.",
      },
    ],
  },
};

export function enStore(id: JaStoreId): JaStore {
  const { openDaily, guide } = jaStore(id);
  return { ...TEXT[id], id, openDaily, guide, area: guide.area };
}
