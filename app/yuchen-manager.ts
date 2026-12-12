import { initialResume, type ResumeData } from "./resume-data";

function byId<T extends { id: string }>(items: T[], id: string): T {
  const item = items.find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing resume entry: ${id}`);
  return item;
}

const { experiences, portfolio } = initialResume;
const energyPlatform = byId(portfolio, "energy-platform");
const pipeline = byId(portfolio, "hamastar-cicd");

// Keep portfolio files reachable when the application is printed or downloaded locally.
function publishedLink<T extends { href: string }>(link: T): T {
  return { ...link, href: new URL(link.href, "https://shangchian.github.io/resume/").href };
}

export const yuchenManagerResume: ResumeData = {
  ...initialResume,
  title: "軟體課級主管 / 全端系統架構與專案管理（C# / MS-SQL / Python / JS / IoT）",
  summary:
    "自 2011 年投入軟體研發，具 15 年以上軟硬整合與專案交付經驗。曾任技術課長與專案副理，在哈瑪星帶領 6 人團隊，近 4 個月完成約 980 萬元的台北漁產交易管理系統驗收。以 C#（ASP.NET / ABP / MVC）與 MS-SQL 建置後端，開發 JavaScript 管理介面。曾用 Python 採集 RS-485 / Modbus 設備資料，以 React 呈現能源監控 Dashboard。帶領團隊制定開發規範，透過 Code Review、CI/CD 與資安掃描把關交付品質。",
  core: [
    "團隊管理與專案交付｜帶領 6 人開發團隊，近 4 個月完成約 980 萬元系統驗收。以任務分派與進度追蹤作為績效指導、評估變更與交付風險的依據。",
    "後端與系統架構｜以 C#、ASP.NET / ABP / MVC 設計 RESTful API 與資料庫，以 T-SQL 串接 MS-SQL，並以 Go 開發資料清洗與事件處理服務。",
    "工程品質與流程治理｜透過系統設計評估與 Code Review 檢視實作，導入 Bitbucket / Jenkins CI/CD，以 Fortify 檢查後端程式碼、MobSF 掃描行動應用。",
    "IoT 與能源監控｜以 Python 透過 RS-485 / Modbus 採集設備資料，整合 Go 服務、React 儀表板與 JavaScript 管理後台，掌握設備即時狀態。",
  ],
  skills: [
    {
      label: "Backend / .NET & DB",
      items: ["C#", "ASP.NET / ABP / MVC", "MS-SQL / T-SQL", "RESTful API", "PostgreSQL", "Redis", "Go"],
    },
    {
      label: "Engineering & Management",
      items: ["系統架構", "任務分派與進度管理", "Code Review", "Git", "Bitbucket / Jenkins CI/CD", "Docker", "Fortify / MobSF"],
    },
    {
      label: "Web / Python / IoT",
      items: ["JavaScript", "TypeScript", "React", "Python", "RS-485", "Modbus", "WebSocket", "MQTT"],
    },
    {
      label: "App / Mobile",
      items: ["Flutter", "Android", "iOS", "Riverpod", "SQLite", "Firebase"],
    },
  ],
  experiences: [
    {
      ...byId(experiences, "flc-2026"),
      role: "App / Web 跨平台開發負責人",
      portfolioLink: undefined,
      focus: "既有系統接手、交易可靠性與營運權限管理",
      stack: ["JavaScript", "Firebase", "Cloud Functions", "REST API", "Flutter"],
      highlights: [
        "接手 ECOCO App 後梳理既有架構、技術債與上架阻礙，兩個月內穩定交付 App Store 與 Google Play 版本。",
        "在點數與內購交易加入冪等性（Idempotency）檢查，防止重複扣款。以配發確認、異常單上報、退款與補發處理扣款後未配發的情況。",
        "改良 JavaScript 營運後台，以 Firebase Custom Claims 實作以角色為基礎的存取控制（RBAC），並加入設定驗證。",
      ],
    },
    {
      ...byId(experiences, "ruiyu-2024"),
      role: "全端 / IoT 跨平台開發負責人",
      focus: "能源監控 Dashboard、充電站營運後台與設備到雲端的資料整合",
      stack: ["React", "TypeScript", "Python", "RS-485 / Modbus", "Go", "MQTT", "WebSocket"],
      highlights: [
        "以 React / TypeScript 開發台科大能源監控 Dashboard，呈現鋰電池、液流電池、太陽能與充電站狀態。建置營運 CMS，導入 orval 從 API 規格產生型別與 hooks。",
        "在 Raspberry Pi 以 Python 透過 RS-485 / Modbus 採集能源設備資料，再以 WebSocket 即時上傳。",
        "以 Go 開發資料清洗 Worker、API 與 MQTT Client，串接 PostgreSQL、Redis 與 AWS IoT Core。設計重連、逾時與背景同步，維持設備、雲端與用戶端資料一致。",
      ],
    },
    {
      ...byId(experiences, "hamastar-2022"),
      focus: "政府與企業專案交付、.NET 後端架構及團隊開發規範",
      stack: ["C#", "ABP 6 / 7", "MVC", "MS-SQL", "Bitbucket CI/CD", "MobSF", "Fortify"],
      highlights: [
        "帶領 6 人團隊開發行動端與網頁後端，主導 Code Review，追蹤進度並控管需求變更風險。主責的台北漁產交易管理系統在近 4 個月內完成驗收，專案金額約 980 萬元。",
        "以 C#、ABP 6.0 / 7.0 與 MVC 規劃後端架構、RESTful API 規格與資料庫。原住民知識體系採用 MS-SQL 與 Neo4j，支援知識審核與關聯查詢。",
        "制定 Flutter 開發準則，建置 Bitbucket Pipeline，串接建置、MobSF 掃描、Fastlane 上傳與版本封存。原住民知識體系後端採用 Fortify 進行資安檢查。",
      ],
    },
    {
      ...byId(experiences, "aver-2022"),
      focus: "新晶片導入評估與產品驗證",
      stack: ["RK3588", "Linux / Buildroot", "C / C++", "UVC", "RTSP"],
      highlights: [
        "建置 RK3588 與 Linux Buildroot 驗證環境，測試雙感應器輸入、HDMI / UVC 輸出與 RTSP 串流效能，評估新晶片導入產品的可行性。",
      ],
    },
    {
      ...byId(experiences, "kao-chi-2020"),
      focus: "WMS 現場作業、資料庫整合與發布流程",
      stack: ["T-SQL", "MS-SQL", "WebAPI", "Jenkins CI/CD", "Android / MVVM"],
      highlights: [
        "規劃 WMS 手持設備作業流程，支援入庫、揀貨、出貨與盤點。透過 WebAPI 與 T-SQL 串接 MS-SQL，整合現場作業與倉儲資料。",
        "制定 Android 架構與開發準則，以 Jenkins CI/CD 統一發布流程，並導入 LogService 支援現場設備遠端除錯。",
      ],
    },
    {
      ...byId(experiences, "asus-2015"),
      focus: "智慧點餐專案開發負責人、系統整合與 BSP 開發",
      stack: ["Android / BSP", "RESTful API", "WebSocket", "BLE", "Jira"],
      highlights: [
        "擔任智慧點餐系統專案開發負責人，評估技術方案、分派任務並追蹤進度，負責系統整合。",
        "負責 CVR 平台的 Bootloader、硬體驅動與 Flash 工具開發，改善裝置更新與維護流程。",
      ],
    },
    {
      ...byId(experiences, "i-catch-2011"),
      focus: "嵌入式影像平台、韌體協作與客戶技術支援",
      stack: ["C", "GDB", "SPI", "I2C", "UART"],
      highlights: [
        "與韌體團隊整合影像平台及周邊介面，分析開機時間、延遲與功耗，並擔任客戶技術窗口。",
      ],
    },
  ],
  portfolio: [
    {
      ...energyPlatform,
      title: "能源監控 Dashboard 與設備資料採集",
      summary: "從 RS-485 / Modbus 採集、Go 資料清洗到 React 即時儀表板，串起設備與雲端。台科大儀表板可檢視電池、太陽能與充電站的運轉狀態。",
      role: "能源儀表板、後端服務及設備整合開發",
      stack: ["Python", "RS-485 / Modbus", "Go", "React", "TypeScript"],
      links: energyPlatform.links.filter((link) => link.label.includes("能源監控儀表板")),
    },
    {
      ...byId(portfolio, "indigenous-knowledge"),
      summary: "以 C# / ABP / MVC 與 MS-SQL 建置知識匯入、審核與維護後台，整合 Neo4j 關聯查詢，使用 Fortify 檢查程式碼。",
    },
    { ...pipeline, links: pipeline.links.map(publishedLink) },
    {
      ...byId(portfolio, "giant-wms"),
      links: [
        publishedLink({
          label: "WMS 現場作業與技術說明（PDF 第 3 頁）",
          href: "portfolio/app-experience-2021-2024.pdf#page=3",
        }),
      ],
    },
  ],
  attachments: initialResume.attachments
    .filter((item) => item.href.endsWith("portfolio-shang-to-2025.pdf"))
    .map(publishedLink),
};

export function getYuchenMetadata(edition: "application" | "full") {
  const title = `${yuchenManagerResume.name}｜宇辰系統科技・軟體課級主管履歷`;
  return {
    title: edition === "full" ? `${title}（完整版）` : title,
    description: yuchenManagerResume.summary,
  };
}

// These three roles retain the delivery-focused narrative and add the day-to-day
// responsibilities omitted from the shorter application.
const fullJobDetails: Record<string, { highlights: string[]; stack: string[] }> = {
  "flc-2026": {
    highlights: [
      "維護站點查詢與收藏、商家優惠、點數及通知導頁。串接 REST API 與 S3 JSON，以 Drift 快取資料，並整合 GA4 與 Deep Link。",
      "維護 ECO-Buddy 的任務、錢包、背包與推播，管理 Firestore 多資料庫配置，支援點數、IAP 與混合支付。",
    ],
    stack: ["REST API", "Firestore", "GA4"],
  },
  "ruiyu-2024": {
    highlights: [
      "獨立主導 POS 充電繳費與 iOS / Android 會員 App，整合身分驗證、支付、發票與即時通訊，負責背景任務與維運監控。",
    ],
    stack: ["Python", "RS-485", "Modbus", "MQTT", "Vite", "Webhook"],
  },
  "hamastar-2022": {
    highlights: [
      "主導雙北世壯運、智慧巡檢與無紙化會議系統的行動端開發，並支援台新人壽 iPadOS 要保書專案。",
    ],
    stack: ["MVC", "Bitbucket Pipeline", "Fortify"],
  },
};

const featuredProjects = yuchenManagerResume.portfolio;

export const yuchenManagerFullResume: ResumeData = {
  ...yuchenManagerResume,
  experiences: experiences.map((source) => {
    const selected = yuchenManagerResume.experiences.find((job) => job.id === source.id);
    const extra = fullJobDetails[source.id];
    return {
      ...source,
      role: selected?.role ?? source.role,
      focus: selected?.focus ?? source.focus,
      highlights: extra && selected ? [...selected.highlights, ...extra.highlights] : source.highlights,
      stack: extra ? [...source.stack, ...extra.stack] : source.stack,
    };
  }),
  portfolio: [
    ...featuredProjects.map((selected) => {
      const source = byId(portfolio, selected.id);
      const otherLinks = source.links.map(publishedLink).filter(
        (link) => !selected.links.some((existing) => existing.href === link.href),
      );
      return {
        ...selected,
        role: source.role,
        stack: [...new Set([...selected.stack, ...source.stack])],
        links: [...selected.links, ...otherLinks],
      };
    }),
    ...portfolio.filter((source) => !featuredProjects.some((selected) => selected.id === source.id)),
  ],
  attachments: initialResume.attachments.map(publishedLink),
};
