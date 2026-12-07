import type { Experience } from '../types';

// 以下結合「DBA 階段目標」與「經歷範本」，你可隨時替換為真實任職公司、職務期間與考取證照
export const experiences: Experience[] = [
  {
    id: 'exp-1',
    type: 'work',
    title: '資料庫管理員 (DBA)｜實務與架構精進階段',
    company: '目標方向：高可用與可靠性資料庫工程 (DBRE)',
    location: '台灣 (TW)',
    description: [
      '專注於 PostgreSQL、MySQL、SQL Server 等關聯式資料庫之核心架構維運、權限安全與日常巡檢',
      '落實主從複製、Patroni / MGR / Always On 等高可用切換演練與 PITR 時間點還原測試',
      '分析生產環境慢查詢與鎖競爭問題，建立索引設計規範與 SQL 上線審核意識',
      '導入 Prometheus、Grafana、PMM 與自動化腳本，將每次故障排查沉澱為標準化 SOP',
    ],
    startDate: '2025-01',
    current: true,
    skills: ['PostgreSQL', 'MySQL', 'SQL Server', 'Redis', 'HA/DR', 'SQL Tuning', 'Prometheus', 'Grafana'],
  },
  {
    id: 'exp-2',
    type: 'project',
    title: 'DBA 實戰實驗室與自動化維運工具累積',
    company: 'GitHub (@Alan0897)',
    location: '台灣 (TW)',
    description: [
      '秉持「人生無非處處是挑戰，屢戰屢敗更要屢敗屢戰」，透過環境模擬反覆驗證高可用容錯轉移與災備還原流程',
      '練習使用 Ansible / Python / Bash 編寫資料庫自動部署、巡檢報表與備份校驗腳本',
      '整理執行計畫判讀、鎖等待分析與參數調校復盤筆記，建立可重複使用的實戰知識庫',
    ],
    startDate: '2024-01',
    current: true,
    skills: ['Python', 'Bash', 'Ansible', 'Docker', 'Backup & Restore', 'Linux'],
    links: [
      { type: 'github', url: 'https://github.com/Alan0897', label: '前往 GitHub' },
    ],
  },
  {
    id: 'exp-3',
    type: 'certification',
    title: '進階目標認證規劃：PostgreSQL / Oracle OCP / AWS Database',
    company: '專業認證進修目標',
    location: '台灣 (TW)',
    description: [
      '系統化深化資料庫內部儲存引擎、備份還原演練 (RMAN / pgBackRest) 與雲端託管資料庫架構知識',
      '以通過國際資料庫與雲端架構認證作為階段檢核里程碑',
    ],
    startDate: '2026-01',
    current: true,
    skills: ['PostgreSQL', 'Oracle Database', 'AWS RDS / Aurora', '架構安全'],
  },
  {
    id: 'exp-4',
    type: 'education',
    title: '國立臺北商業大學 (NTUB)｜資訊相關背景',
    company: 'National Taipei University of Business',
    location: '台灣 (TW)',
    description: [
      '累積資料庫系統、作業系統、網路與軟體工程基礎能力，並持續延伸至企業級 DBA 實務領域',
    ],
    startDate: '2023-09',
    current: true,
    skills: ['資料庫系統', 'SQL', '作業系統', '資訊管理'],
  },
];

export const experienceTypes = [
  { value: 'work', label: '工作經歷', icon: '💼' },
  { value: 'education', label: '教育背景', icon: '🎓' },
  { value: 'project', label: '專案經驗', icon: '🚀' },
  { value: 'certification', label: '專業認證', icon: '🏆' },
  { value: 'volunteer', label: '社群分享', icon: '🤝' },
] as const;
