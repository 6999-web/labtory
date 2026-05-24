import { createStore } from './store.js';
import { createPageLoaders } from './page-loaders.js';
import { API } from './endpoints.js';
import * as services from './services/index.js';

/**
 * 初始化 LabAPI，在 legacy bundle 加载后调用 bindGlobals。
 */
export function createLabAPI() {
  const store = createStore();
  let getGlobals = () => ({});
  let pageApi = null;

  const api = {
    store,
    endpoints: API,
    services,

    bindGlobals(getter) {
      getGlobals = getter;
      pageApi = createPageLoaders(store, getGlobals, () => ({
        renderOverviewFooterLeft: window.renderOverviewFooterLeft,
        drawOverviewCharts: window.drawOverviewCharts,
        renderDeviceList: window.renderDeviceList,
        recalculateStats: window.recalculateStats,
        initInteractiveMap: window.initInteractiveMap,
        renderAchievementsFooterLeft: window.renderAchievementsFooterLeft,
        switchSubTab: window.switchSubTab,
        initDynProjects: window.initDynProjects,
        initActivities: window.initActivities,
        initDevicesPage: window.initDevicesPage,
      }));
      api.loadScreenData = pageApi.loadScreenData;
      api.loadPage = pageApi.loadPage;
      api.refreshAchievementsSubTab = pageApi.refreshAchievementsSubTab;
      api.loadProjectDetail = pageApi.loadProjectDetail;
      api.loadSpaceEnvironment = pageApi.loadSpaceEnvironment;
    },

    /** @type {() => Promise<import('./types.js').FetchResult>} */
    loadScreenData: async () => ({ ok: false, source: 'fallback' }),

    /** @type {(tabId: string, options?: object) => Promise<void>} */
    loadPage: async () => {},

    async bootstrap() {
      const health = await services.global.fetchHealth();
      store.global.health = health.data;

      const screen = await pageApi.loadScreenData();
      const g = getGlobals();

      if (!screen.ok) {
        window.switchTab?.('overview');
        return screen;
      }

      const activeTabBtn = document.querySelector('.tab-btn.border-cyan-400\\/60');
      if (activeTabBtn) {
        const currentTabId = activeTabBtn.id.replace('tab-', '');
        await pageApi.loadPage(currentTabId);
      } else {
        await pageApi.loadPage('overview');
      }

      return screen;
    },
  };

  return api;
}
