/**
 * 后端接口路径登记表（与 labhub-mvp 对齐）。
 * 实现状态见各 service 文件顶部注释。
 */
export const API = {
  health: '/api/health',

  /** 大屏四库聚合 — 已实现 */
  screenData: '/api/screen-data',
  papers: '/api/papers',
  intellectualProperty: '/api/ip',
  competitions: '/api/competitions',
  projects: '/api/projects',
  importExcel: '/api/import/excel',
  aiChat: '/api/ai/chat',

  /** 全景总览 — 预留 */
  overviewSummary: '/api/overview/summary',
  overviewCharts: '/api/overview/charts',
  overviewRecentActivities: '/api/activities',

  /** 成果展览 — 预留 */
  achievementsSummary: '/api/achievements/summary',
  achievementsFooter: '/api/footer-context',
  blockchainFeed: '/api/blockchain/feed',

  /** 项目动态 — 预留 */
  projectKanban: (projectId) => `/api/projects/${projectId}/kanban`,
  projectLogs: (projectId) => `/api/projects/${projectId}/logs`,
  projectTeam: (projectId) => `/api/projects/${projectId}/team`,
  projectBudget: (projectId) => `/api/projects/${projectId}/budget`,

  /** 活动风采 — 预留 */
  activities: '/api/activities',
  activityDetail: (id) => `/api/activities/${id}`,
  activitiesStats: '/api/activities/stats',
  activitiesUpcoming: '/api/activities/upcoming',
  activityComments: (id) => `/api/activities/${id}/comments`,
  activityLike: (id) => `/api/activities/${id}/like`,

  /** 设备管控 — 预留 */
  devicesTwin: '/api/devices/twin',
  deviceStatus: (deviceId) => `/api/devices/${deviceId}/status`,
  deviceCommand: (deviceId) => `/api/devices/${deviceId}/commands`,
  deviceDiagnostic: (deviceId) => `/api/devices/${deviceId}/diagnostic`,
  spaceEnvironment: (spaceId) => `/api/spaces/${spaceId}/environment`,
  deviceAlerts: '/api/devices/alerts',

  /** 全局遥测 — 预留 */
  telemetrySummary: '/api/telemetry/summary',
};
