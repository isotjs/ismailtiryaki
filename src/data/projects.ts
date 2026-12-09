type Localized = { en: string; tr: string };

type StatLabel =
  | "commits"
  | "commitsOnMain"
  | "pullRequestsOpened"
  | "files"
  | "issues"
  | "repositories"
  | "languages"
  | "version"
  | "manifestVersion";

export type ProjectDetail = {
  summary: Localized;
  highlights: Localized[];
  stats: { value: string; label: Localized }[];
};

export type Project = {
  id: string;
  name: string;
  language: string;
  kind: "project" | "organization";
  url: string;
  external?: string;
  description: Localized;
  details: ProjectDetail;
};

const statLabels: Record<StatLabel, Localized> = {
  commits: { en: "Commits", tr: "Commit" },
  commitsOnMain: { en: "Commits on main", tr: "Ana daldaki commit" },
  pullRequestsOpened: { en: "Pull requests opened", tr: "Açılan pull request" },
  files: { en: "Files", tr: "Dosya" },
  issues: { en: "Issues", tr: "Issue" },
  repositories: { en: "Repositories", tr: "Depo" },
  languages: { en: "Languages", tr: "Dil" },
  version: { en: "Version", tr: "Sürüm" },
  manifestVersion: { en: "Manifest version", tr: "Manifest sürümü" },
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
    details: {
      summary: {
        en: "Todosian reads and writes Markdown files in an Obsidian vault instead of copying them into a database. The folder you pick stays the source of truth.",
        tr: "Todosian, Markdown dosyalarını bir veritabanına kopyalamak yerine Obsidian kasasında doğrudan okuyup yazar. Seçtiğin klasör verinin tek kaynağı olarak kalır.",
      },
      highlights: [
        {
          en: "Each Markdown file is a category. Todos, subtasks, due dates and recurrence metadata follow the Obsidian Tasks plugin format.",
          tr: "Her Markdown dosyası bir kategori. Yapılacaklar, alt görevler, bitiş tarihleri ve tekrar meta verisi Obsidian Tasks eklentisinin biçimini izler.",
        },
        {
          en: "Folder selection uses the Storage Access Framework with persistent permission, and edits are written back in place.",
          tr: "Klasör seçimi kalıcı izinle Storage Access Framework üzerinden yapılır; değişiklikler dosyanın kendisine yazılır.",
        },
        {
          en: "Daily Focus screen, WorkManager due reminders, and Glance home screen widgets.",
          tr: "Daily Focus ekranı, WorkManager ile bitiş hatırlatıcıları ve Glance ana ekran widget'ları.",
        },
        {
          en: "Material 3 with dynamic color, sorting and grouping, lazy loading, and F-Droid distribution.",
          tr: "Dinamik renkli Material 3, sıralama ve gruplama, lazy loading ve F-Droid dağıtımı.",
        },
      ],
      stats: [
        { value: "108", label: statLabels.commits },
        { value: "17", label: statLabels.pullRequestsOpened },
        { value: "141", label: statLabels.files },
        { value: "2.3", label: statLabels.version },
      ],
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
    details: {
      summary: {
        en: "A Manifest V3 Firefox extension that removes Reels and Explore from Instagram. It works on desktop and mobile layouts and keeps its settings on the device.",
        tr: "Instagram'da Reels ve Explore bölümlerini kaldıran, Manifest V3 tabanlı bir Firefox eklentisi. Masaüstü ve mobil düzenlerde çalışır, ayarlarını cihazda tutar.",
      },
      highlights: [
        {
          en: "Hides the Reels and Explore sections and blocks direct /reels/ and /explore/ visits.",
          tr: "Reels ve Explore bölümlerini gizler, doğrudan /reels/ ve /explore/ ziyaretlerini engeller.",
        },
        {
          en: "Supports both desktop and mobile Instagram layouts.",
          tr: "Hem masaüstü hem de mobil Instagram düzenini destekler.",
        },
        {
          en: "Grayscale mode, a hidden Threads button, and a debug mode.",
          tr: "Gri ton modu, gizlenen Threads düğmesi ve hata ayıklama modu.",
        },
        {
          en: "Five interface languages: English, German, French, Russian and Turkish.",
          tr: "Beş arayüz dili: İngilizce, Almanca, Fransızca, Rusça ve Türkçe.",
        },
      ],
      stats: [
        { value: "6", label: statLabels.commits },
        { value: "20", label: statLabels.files },
        { value: "5", label: statLabels.languages },
        { value: "MV3", label: statLabels.manifestVersion },
      ],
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
      en: "YouTube Music client for Android and the desktop. I contribute to the Kotlin Multiplatform rewrite.",
      tr: "Android ve masaüstü için YouTube Music istemcisi. Kotlin Multiplatform yeniden yazımına katkıda bulunuyorum.",
    },
    details: {
      summary: {
        en: "Metrolist is a YouTube Music client for Android and the desktop, built with Kotlin Multiplatform. I contributed to the KMP rewrite for about seven months: desktop Compose Multiplatform, the shared playback engine, memory management, gapless playback and crossfade, Wayland support, and CI. Most development happened in a private, now archived KMP repository. That repository was squash-merged into the public Metrolist repository for the 14.0.0 multiplatform release, so individual commits are not fully visible in the public history.",
        tr: "Metrolist, Android ve masaüstü için Kotlin Multiplatform ile geliştirilen bir YouTube Music istemcisi. KMP yeniden yazımına yaklaşık yedi ay boyunca katkıda bulundum: masaüstü Compose Multiplatform, ortak oynatma motoru, bellek yönetimi, gapless oynatma ve crossfade, Wayland desteği ve CI. Geliştirmenin büyük kısmı özel ve artık arşivlenmiş bir KMP deposunda geçti. Bu depo, 14.0.0 multiplatform sürümü için herkese açık Metrolist deposuna squash merge edildi; bu yüzden tek tek commitler herkese açık geçmişte tam olarak görünmüyor.",
      },
      highlights: [
        {
          en: "Desktop Compose Multiplatform: playback state, window restore, tray integration, top bar, layouts and sidebar components.",
          tr: "Masaüstü Compose Multiplatform: oynatma durumu, pencere geri yükleme, sistem tepsisi, üst çubuk, düzenler ve kenar çubuğu bileşenleri.",
        },
        {
          en: "Shared playback engine work: memory management, gapless playback and crossfade, and Wayland support.",
          tr: "Ortak oynatma motoru: bellek yönetimi, gapless oynatma ve crossfade ile Wayland desteği.",
        },
        {
          en: "CI setup and shared settings and lyrics views used by both the Android and desktop apps.",
          tr: "CI kurulumu ile hem Android hem masaüstü uygulamasının kullandığı ortak ayarlar ve şarkı sözü görünümleri.",
        },
        {
          en: "About seven months of work, 207 commits and 14 pull requests. The KMP repository was squash-merged for the 14.0.0 release.",
          tr: "Yaklaşık yedi aylık çalışma, 207 commit ve 14 pull request. KMP deposu 14.0.0 sürümü için squash merge edildi.",
        },
      ],
      stats: [
        { value: "207", label: statLabels.commits },
        { value: "201", label: statLabels.commitsOnMain },
        { value: "14", label: statLabels.pullRequestsOpened },
        { value: "361", label: statLabels.files },
      ],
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
    details: {
      summary: {
        en: "Rama is a group of small Android apps: Mako launcher, Teyin file manager, Okapi, Fikret, Bohio and the Tavuk Discord bot. I contribute to Mako, Teyin, Tavuk and the Rama website.",
        tr: "Rama, küçük Android uygulamalarından oluşan bir grup: Mako başlatıcı, Teyin dosya yöneticisi, Okapi, Fikret, Bohio ve Tavuk Discord botu. Mako, Teyin, Tavuk ve Rama sitesine katkıda bulunuyorum.",
      },
      highlights: [
        {
          en: "Mako launcher: double-tap lock, multi-group support, hidden apps, wallpaper fixes, and Turkish and German localization.",
          tr: "Mako başlatıcı: çift dokunuşla kilitleme, çoklu grup desteği, gizli uygulamalar, duvar kağıdı düzeltmeleri ve Türkçe/Almanca yerelleştirme.",
        },
        {
          en: "Teyin file manager: context menu, file info, hidden folder toggle and localization.",
          tr: "Teyin dosya yöneticisi: bağlam menüsü, dosya bilgisi, gizli klasör açma/kapama ve yerelleştirme.",
        },
        {
          en: "Tavuk Discord bot: the /announce command for app announcements.",
          tr: "Tavuk Discord botu: uygulama duyuruları için /announce komutu.",
        },
        {
          en: "Rama website: loading animation and a scroll indicator.",
          tr: "Rama sitesi: yükleme animasyonu ve kaydırma göstergesi.",
        },
      ],
      stats: [
        { value: "69", label: statLabels.commits },
        { value: "17", label: statLabels.pullRequestsOpened },
        { value: "4", label: statLabels.issues },
        { value: "4", label: statLabels.repositories },
      ],
    },
  },
];
