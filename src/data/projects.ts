import type { Project } from '../types';

// 以下為 DBA 實戰案例與架構目標展示（之後可將連結替換為你的真實 GitHub Repo）
export const projects: Project[] = [
  {
    id: 'project-1',
    title: '核心交易系統 PostgreSQL 高可用與異地備援建置',
    description: `設計基於 Patroni + etcd + HAProxy 的三節點高可用叢集，
      並搭配 pgBackRest 實作跨機房異地備援與時間點還原 (PITR)。
      目標將異常自動切換時間 (RTO) 壓縮至 30 秒內、資料遺失風險 (RPO) 趨近於 0，維持 99.99% 可用性。`,
    shortDescription: 'Patroni + etcd + HAProxy 高可用叢集建置，RTO < 30 秒，達成 99.99% SLA',
    thumbnail: '/projects/ha-cluster.svg',
    tags: ['精選', '高可用架構', 'PostgreSQL', 'RTO < 30s'],
    techStack: ['PostgreSQL', 'Patroni', 'etcd', 'HAProxy', 'pgBackRest', 'Keepalived', 'Ansible'],
    category: 'ha-dr',
    status: 'completed',
    featured: true,
    impact: '目標指標：故障切換 RTO < 30s，系統可用性 99.99%',
    links: [
      { type: 'github', url: 'https://github.com/Alan0897', label: 'GitHub 主頁' },
    ],
    startDate: '2024-03',
    endDate: '2024-08',
  },
  {
    id: 'project-2',
    title: '高併發場景 MySQL 慢查詢治理與分表調校',
    description: `盤點全站高頻慢查詢並重構複合索引、消除隱式轉型與回表瓶頸，
      針對大型訂單歷史資料導入時間分區與冷熱資料歸檔策略，並搭配 ProxySQL 實作讀寫分離。
      大幅降低主庫 CPU 與 I/O 負載，提升尖峰 QPS 承載能力。`,
    shortDescription: '重構索引與 ProxySQL 讀寫分離，顯著降低慢查詢延遲與主庫 CPU 負載',
    thumbnail: '/projects/query-tuning.svg',
    tags: ['精選', '效能調校', '高併發', 'MySQL'],
    techStack: ['MySQL 8.0', 'ProxySQL', 'PMM', 'pt-query-digest', 'Partitioning', 'Redis'],
    category: 'tuning',
    status: 'completed',
    featured: true,
    impact: '目標指標：消除全表掃描與鎖競爭，P99 查詢延遲大幅下降',
    links: [
      { type: 'github', url: 'https://github.com/Alan0897', label: 'GitHub 主頁' },
    ],
    startDate: '2023-08',
    endDate: '2023-11',
  },
  {
    id: 'project-3',
    title: '地端資料庫零停機上雲遷移 (CDC / AWS Aurora)',
    description: `規劃將地端自建資料庫平滑遷移至雲端託管服務，透過 DMS 搭配邏輯複寫 CDC 持續同步增量資料，
      並以自動化資料一致性比對腳本與壓測驗證，在低停機窗口內完成流量切換。`,
    shortDescription: '透過 CDC 邏輯複寫與資料校驗實現低停機雲端資料庫遷移',
    thumbnail: '/projects/cloud-migration.svg',
    tags: ['雲端遷移', 'CDC', 'AWS Aurora'],
    techStack: ['AWS Aurora', 'AWS DMS', 'PostgreSQL', 'Python', 'Terraform', 'PgBouncer'],
    category: 'migration',
    status: 'in-progress',
    featured: false,
    impact: '目標指標：雙邊資料零差異校驗，切換停機窗口 < 90 秒',
    links: [
      { type: 'github', url: 'https://github.com/Alan0897', label: 'GitHub 主頁' },
    ],
    startDate: '2025-01',
  },
  {
    id: 'project-4',
    title: '全平台資料庫監控告警與自動化備份還原演練系統',
    description: `整合 Prometheus、postgres_exporter、mysqld_exporter、redis_exporter 與 Grafana 建立統一監控大盤，
      涵蓋連線數飽和度、Replication Lag、死鎖、Buffer Hit Ratio 與磁碟容量預測，並排程自動化還原驗證確保備份有效。`,
    shortDescription: 'Prometheus + Grafana 全域監控大盤與自動化備份還原驗證',
    thumbnail: '/projects/monitoring-automation.svg',
    tags: ['DBOps', '可觀測性', '災備演練'],
    techStack: ['Prometheus', 'Grafana', 'Alertmanager', 'Python', 'Ansible'],
    category: 'automation',
    status: 'in-progress',
    featured: false,
    impact: '目標指標：備份還原驗證覆蓋率 100%，建立事前預警能力',
    links: [
      { type: 'github', url: 'https://github.com/Alan0897', label: 'GitHub 主頁' },
    ],
    startDate: '2025-03',
  },
  {
    id: 'project-5',
    title: 'Redis Cluster 熱點 Key 治理與記憶體成本優化',
    description: `排查快取集群延遲毛刺，透過 BigKey / HotKey 掃描與資料結構拆分、調整淘汰策略與壓縮編碼，
      在維持高命中率的前提下降低記憶體消耗並預防快取雪崩。`,
    shortDescription: 'BigKey/HotKey 治理與結構壓縮，最佳化記憶體使用並維持毫秒級回應',
    thumbnail: '/projects/redis-tuning.svg',
    tags: ['Redis', '快取架構', '效能優化'],
    techStack: ['Redis Cluster', 'Sentinel', 'Prometheus', 'Lua', 'Python'],
    category: 'cloud-db',
    status: 'completed',
    featured: false,
    impact: '目標指標：消除熱點延遲毛刺，提升記憶體利用率',
    links: [
      { type: 'github', url: 'https://github.com/Alan0897', label: 'GitHub 主頁' },
    ],
    startDate: '2024-05',
    endDate: '2024-09',
  },
];

export const projectCategories = [
  { value: 'all', label: '全部專案' },
  { value: 'ha-dr', label: '高可用 / 災備' },
  { value: 'tuning', label: '效能調校' },
  { value: 'migration', label: '資料庫遷移' },
  { value: 'automation', label: '監控與自動化' },
  { value: 'cloud-db', label: '雲端 / NoSQL' },
] as const;
