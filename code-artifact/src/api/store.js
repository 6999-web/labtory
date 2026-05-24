/**
 * 页面级数据仓：接口返回写入此处，UI 层优先读取 store，再回退内置数据。
 */
export function createStore() {
  return {
    meta: {
      screenData: { source: 'fallback', loadedAt: null, error: null },
      pages: {},
    },

    /** @type {import('./types.js').ScreenData | null} */
    screen: null,

    overview: {
      summary: null,
      charts: null,
      recentActivities: null,
      devicesTwin: null,
    },

    achievements: {
      summary: null,
      footerContext: null,
      blockchainFeed: null,
    },

    projects: {
      kanban: {},
      logs: {},
      team: {},
      budget: {},
    },

    activities: {
      list: null,
      stats: null,
      upcoming: null,
    },

    devices: {
      twin: null,
      environment: {},
      alerts: null,
    },

    global: {
      telemetry: null,
      health: null,
    },
  };
}

export function markPage(store, pageId, patch) {
  store.meta.pages[pageId] = {
    source: 'fallback',
    loadedAt: null,
    error: null,
    ...store.meta.pages[pageId],
    ...patch,
  };
}
