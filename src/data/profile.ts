import type { ContactConfig, Profile, SocialLink } from '../types';

export const profile: Profile = {
  name: '張詠皓 Alan',
  title: '資料庫管理員 (DBA)',
  description: `人生無非處處是挑戰，屢戰屢敗更要屢敗屢戰
短期目標：深入打磨關聯式資料庫（PostgreSQL、MySQL、SQL Server）的日常維運、SQL 執行計畫調校、索引優化與自動化備份還原演練，在每一次故障排查與壓力測試中累積穩定可靠的實戰力。
長期目標：朝向 Database Reliability Engineer (DBRE) 邁進，結合高可用叢集架構（HA/DR）、可觀測性監控告警與 Infrastructure as Code 自動化治理，守護核心資料的零遺失與系統高可用性。`,
  avatar: '/avatar.svg', // 之後可替換為真實頭像，例如 /avatar.jpg
  email: '11256042@ntub.edu.tw',
  location: '台灣 (TW)',
  availabilityBadge: 'DBA 實務精進中｜歡迎技術交流',
  // 若有正式履歷 PDF，請放入 public/resume.pdf 並取消下面註解
  // resumeUrl: '/resume.pdf',
  social: [
    {
      platform: 'github',
      url: 'https://github.com/Alan0897',
      label: 'GitHub',
      handle: '@Alan0897',
    },
    {
      platform: 'email',
      url: 'mailto:11256042@ntub.edu.tw',
      label: 'Email',
      handle: '11256042@ntub.edu.tw',
    },
  ] as SocialLink[],
  highlights: [
    {
      icon: '🛡️',
      title: '高可用與災備 (HA/DR)',
      desc: '致力於打造具備自動容錯轉移與異地備援的資料庫架構，嚴格把關 RTO 與 RPO 指標',
    },
    {
      icon: '⚡',
      title: 'SQL 與索引效能調校',
      desc: '透過執行計畫分析、慢查詢排查與索引設計，消除鎖競爭與 I/O 瓶頸，提升查詢吞吐量',
    },
    {
      icon: '🔄',
      title: '零停機遷移與結構變更',
      desc: '重視變更前的驗證與回滾預案，運用線上無鎖 DDL 與雙寫校驗降低對線上服務的衝擊',
    },
    {
      icon: '📊',
      title: '可觀測性與告警治理',
      desc: '整合 Prometheus、Grafana 與資料庫效能指標，落實事前容量預警與異常快速定位',
    },
    {
      icon: '🤖',
      title: '自動化維運 (DBOps)',
      desc: '以腳本與 IaC 工具自動化處理日常巡檢、備份校驗與定期還原演練，減少人工誤操作',
    },
    {
      icon: '🔥',
      title: '堅韌抗壓與持續復盤',
      desc: '秉持「屢戰屢敗更要屢敗屢戰」的精神，從每次線上問題與壓測挑戰中沉澱 SOP 與經驗',
    },
  ],
  metrics: [
    { label: '目標定位', value: 'DBA / DBRE' },
    { label: '可靠性目標', value: '99.99% SLA' },
    { label: '核心聚焦', value: 'HA/DR · 效能調校' },
    { label: '所在地區', value: '台灣 (TW)' },
  ],
  statusItems: [
    { color: 'green', text: '持續累積資料庫架構與效能調校實戰' },
    { color: 'blue', text: '歡迎透過 Email 或 GitHub 技術交流' },
    { color: 'purple', text: '長期方向：高可用與自動化資料庫工程' },
  ],
};

export const contactConfig: ContactConfig = {
  // 若未來申請 Formspree，填入 https://formspree.io/f/你的ID；留空則會自動改用 Email 客戶端寄信
  formAction: '',
  faqs: [
    {
      q: '目前專注哪些資料庫技術方向？',
      a: '聚焦於關聯式資料庫（PostgreSQL、MySQL、SQL Server、Oracle）、快取與 NoSQL（Redis、MongoDB），以及高可用架構、備份還原與 SQL 效能調校。',
    },
    {
      q: '現階段的核心成長目標是什麼？',
      a: '強化高併發情境下的慢查詢診斷、自動化備份還原演練與 Prometheus / Grafana 監控告警體系，並逐步累積雲端資料庫與 Database as Code 實務。',
    },
    {
      q: '遇到資料庫效能或異常問題時如何著手？',
      a: '從系統資源、連線池、鎖等待與慢查詢日誌盤點問題，透過執行計畫找出瓶頸並制定改善與驗證方案，每次處理後整理成復盤筆記。',
    },
    {
      q: '如何與我聯繫或交流技術？',
      a: '歡迎直接透過左側表單、寄信至 11256042@ntub.edu.tw，或在 GitHub (@Alan0897) 上交流討論。',
    },
  ],
};

export const siteConfig = {
  name: `${profile.name} - DBA 個人簡介`,
  description: '張詠皓 (Alan) 的 DBA 個人簡介與目標藍圖，聚焦資料庫高可用架構、SQL 效能調校與自動化維運。',
  url: 'https://alan0897.github.io/dba-portfolio/',
  ogImage: '/og-image.jpg',
  keywords: [
    '張詠皓',
    'Alan',
    'DBA',
    '資料庫管理員',
    'Database Reliability Engineer',
    'PostgreSQL',
    'MySQL',
    'SQL Server',
    'Redis',
    '高可用架構',
    '效能調校',
  ],
};
