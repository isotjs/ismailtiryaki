export type Project = {
  id: string;
  name: string;
  language: string;
  kind: "project" | "organization";
  url: string;
  external?: string;
  description: { en: string; tr: string };
};

export const projects: Project[] = [
  {
    id: "todosian-app",
    name: "Todosian",
    language: "Kotlin",
    kind: "project",
    url: "https://github.com/isotjs/todosian-app",
    external: "https://f-droid.org/packages/com.isotjs.todosian",
    description: {
      en: "A minimalist, local-first Android todo app seamlessly integrated with Obsidian.",
      tr: "Obsidian ile bütünleşen, minimal ve verileri cihazda tutan Android yapılacaklar uygulaması.",
    },
  },
  {
    id: "no-more-reels",
    name: "No More Reels",
    language: "JavaScript",
    kind: "project",
    url: "https://github.com/isotjs/no-more-reels",
    external: "https://addons.mozilla.org/en-GB/firefox/addon/no-more-reels/",
    description: {
      en: "A Firefox extension designed to help you break free from endless reels.",
      tr: "Sonsuz reels akışından kurtulmanıza yardımcı olan bir Firefox eklentisi.",
    },
  },
  {
    id: "metrolist",
    name: "Metrolist",
    language: "KMP",
    kind: "organization",
    url: "https://github.com/MetrolistGroup",
    external: "https://metrolist.cc",
    description: {
      en: "YouTube Music client for Android. I am an active open-source developer in the rewrite of the app.",
      tr: "Android için YouTube Music istemcisi. Uygulamanın yeniden yazımında aktif bir açık kaynak geliştiricisiyim.",
    },
  },
  {
    id: "rama",
    name: "Rama",
    language: "Kotlin",
    kind: "organization",
    url: "https://github.com/rama-io",
    external: "https://rama-io.github.io",
    description: {
      en: "Small, focused Android apps built for speed and simplicity. No bloat, no tracking.",
      tr: "Hız ve basitlik için geliştirilen küçük, odaklı Android uygulamaları. Şişkinlik yok, izleme yok.",
    },
  },
];
