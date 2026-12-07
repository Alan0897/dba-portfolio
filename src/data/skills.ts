import type { Skill } from '../types';

export const skills: Skill[] = [
  // RDBMS 關聯式資料庫
  { id: 'postgresql', name: 'PostgreSQL (Patroni / Streaming Replication)', category: 'rdbms', level: 'expert', yearsOfExperience: 5 },
  { id: 'mysql', name: 'MySQL / InnoDB (MGR / GTID / ProxySQL)', category: 'rdbms', level: 'expert', yearsOfExperience: 5 },
  { id: 'sqlserver', name: 'Microsoft SQL Server (Always On AG)', category: 'rdbms', level: 'advanced', yearsOfExperience: 4 },
  { id: 'oracle', name: 'Oracle Database (RAC / Data Guard / RMAN)', category: 'rdbms', level: 'intermediate', yearsOfExperience: 3 },
  { id: 'sql-tuning', name: 'SQL 執行計畫分析與索引設計', category: 'rdbms', level: 'expert', yearsOfExperience: 5 },

  // NoSQL / 快取與搜尋引擎
  { id: 'redis', name: 'Redis (Cluster / Sentinel / 持久化調校)', category: 'nosql', level: 'expert', yearsOfExperience: 4 },
  { id: 'mongodb', name: 'MongoDB (Replica Set / Sharded Cluster)', category: 'nosql', level: 'advanced', yearsOfExperience: 3 },
  { id: 'elasticsearch', name: 'Elasticsearch (索引生命週期與效能調校)', category: 'nosql', level: 'intermediate', yearsOfExperience: 2 },

  // 高可用與災難復原 (HA / DR)
  { id: 'ha-arch', name: '高可用叢集與自動容錯轉移 (HA / Failover)', category: 'ha-dr', level: 'expert', yearsOfExperience: 5 },
  { id: 'backup-recovery', name: 'PITR 時間點還原與 RMAN / pgBackRest / XtraBackup', category: 'ha-dr', level: 'expert', yearsOfExperience: 5 },
  { id: 'zero-downtime', name: '零停機遷移與線上 DDL (gh-ost / pt-osc / DMS)', category: 'ha-dr', level: 'advanced', yearsOfExperience: 4 },
  { id: 'dr-drill', name: '異地雙活／災備演練 (RTO & RPO 治理)', category: 'ha-dr', level: 'advanced', yearsOfExperience: 4 },

  // 監控與可觀測性
  { id: 'pmm', name: 'Percona Monitoring & Management (PMM)', category: 'monitoring', level: 'expert', yearsOfExperience: 4 },
  { id: 'prometheus-grafana', name: 'Prometheus + Grafana + Alertmanager', category: 'monitoring', level: 'expert', yearsOfExperience: 4 },
  { id: 'pgstat', name: 'pg_stat_statements / Performance Schema 診斷', category: 'monitoring', level: 'expert', yearsOfExperience: 5 },

  // 雲端資料庫平台
  { id: 'aws-rds', name: 'AWS RDS / Aurora (Multi-AZ / Global DB)', category: 'cloud', level: 'advanced', yearsOfExperience: 4 },
  { id: 'gcp-cloudsql', name: 'GCP Cloud SQL / AlloyDB', category: 'cloud', level: 'intermediate', yearsOfExperience: 2 },
  { id: 'k8s-db', name: 'Kubernetes StatefulSet / CloudNativePG', category: 'cloud', level: 'intermediate', yearsOfExperience: 2 },

  // 自動化與系統基礎設施
  { id: 'python-bash', name: 'Python / Bash 維運自動化腳本', category: 'automation', level: 'advanced', yearsOfExperience: 5 },
  { id: 'ansible-terraform', name: 'Ansible / Terraform (Database as Code)', category: 'automation', level: 'advanced', yearsOfExperience: 3 },
  { id: 'linux-io', name: 'Linux 核心參數 / 檔案系統 / I/O 調校', category: 'automation', level: 'advanced', yearsOfExperience: 5 },
  { id: 'git-cicd', name: 'Git / Liquibase / Flyway Schema 版本控管', category: 'automation', level: 'advanced', yearsOfExperience: 4 },
];

export const skillCategories = [
  { key: 'rdbms', label: '關聯式資料庫 (RDBMS)', color: 'bg-blue-500/15 text-blue-600 dark:text-blue-400', icon: '🗄️' },
  { key: 'nosql', label: 'NoSQL 與快取引擎', color: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400', icon: '⚡' },
  { key: 'ha-dr', label: '高可用與災難復原 (HA/DR)', color: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400', icon: '🛡️' },
  { key: 'monitoring', label: '監控與效能診斷', color: 'bg-amber-500/15 text-amber-600 dark:text-amber-400', icon: '📊' },
  { key: 'cloud', label: '雲端託管與容器化資料庫', color: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400', icon: '☁️' },
  { key: 'automation', label: '自動化維運與系統工程', color: 'bg-purple-500/15 text-purple-600 dark:text-purple-400', icon: '🤖' },
] as const;

export const levelLabels = {
  beginner: '入門',
  intermediate: '熟練',
  advanced: '精通',
  expert: '專家',
} as const;

export const levelColors = {
  beginner: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  intermediate: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  advanced: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  expert: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
} as const;
