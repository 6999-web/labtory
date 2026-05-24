import { markPage } from './store.js';
import { applyDevicesTwin, applyScreenDataToGlobals } from './sync.js';
import * as screenService from './services/screen.js';
import * as overviewService from './services/overview.js';
import * as achievementsService from './services/achievements.js';
import * as projectsDynService from './services/projects-dyn.js';
import * as activitiesService from './services/activities.js';
import * as devicesService from './services/devices.js';
import * as globalService from './services/global.js';

function setLoading(pageId, loading) {
  const root = document.querySelector(`[data-page-root="${pageId}"]`);
  if (!root) return;
  if (loading) {
    root.setAttribute('data-api-loading', 'true');
  } else {
    root.removeAttribute('data-api-loading');
  }
}

function notify(message) {
  const el = document.getElementById('sys-notification');
  if (el && message) el.textContent = message;
}

/**
 * @param {ReturnType<import('./store.js').createStore>} store
 * @param {() => object} getGlobals
 * @param {object} render - legacy render fns on window
 */
export function createPageLoaders(store, getGlobals, render) {
  async function loadScreenData() {
    const result = await screenService.fetchScreenData();
    store.meta.screenData = {
      source: result.ok ? 'api' : 'fallback',
      loadedAt: new Date().toISOString(),
      error: result.error,
    };

    if (result.ok) {
      applyScreenDataToGlobals(store, getGlobals(), result.data);
      notify('成功从后端 API 加载最新的大屏演示数据。');
      return result;
    }

    notify('无法连通后端服务，已加载内置备用演示数据。');
    return result;
  }

  async function loadOverview() {
    setLoading('overview', true);
    markPage(store, 'overview', { source: 'loading' });

    const [summary, charts, recent, twin, telemetry] = await Promise.all([
      overviewService.fetchSummary(),
      overviewService.fetchCharts(),
      overviewService.fetchRecentActivities(5),
      devicesService.fetchTwin(),
      globalService.fetchTelemetry(),
    ]);

    store.overview.summary = summary.data;
    store.overview.charts = charts.data;
    store.overview.recentActivities = recent.data;
    store.devices.twin = twin.data;
    store.global.telemetry = telemetry.data;

    const g = getGlobals();
    if (twin.ok && twin.data) {
      applyDevicesTwin(g.deviceTwinState, twin.data);
    }

    window.__chartPayload = window.__chartPayload || {};
    if (charts.ok && charts.data) window.__chartPayload.overview = charts.data;

    markPage(store, 'overview', {
      source: summary.ok || charts.ok || twin.ok ? 'mixed' : 'fallback',
      loadedAt: new Date().toISOString(),
    });

    setLoading('overview', false);

    render.renderOverviewFooterLeft?.();
    render.drawOverviewCharts?.();
    render.renderDeviceList?.();
    render.recalculateStats?.();
    render.initInteractiveMap?.();
  }

  async function loadAchievements(subTabId = 'exhibition') {
    setLoading('achievements', true);
    markPage(store, 'achievements', { source: 'loading', subTab: subTabId });

    const [summary, footer] = await Promise.all([
      achievementsService.fetchSummary(),
      achievementsService.fetchFooterContext('achievements', subTabId),
    ]);

    store.achievements.summary = summary.data;
    store.achievements.footerContext = footer.data;

    if (subTabId === 'exhibition') {
      const feed = await achievementsService.fetchBlockchainFeed();
      store.achievements.blockchainFeed = feed.data;
    }

    markPage(store, 'achievements', {
      source: summary.ok ? 'mixed' : 'fallback',
      loadedAt: new Date().toISOString(),
      subTab: subTabId,
    });

    setLoading('achievements', false);

    await render.switchSubTab?.(subTabId);
  }

  async function loadProjects() {
    setLoading('projects', true);
    markPage(store, 'projects', { source: 'loading' });

    const g = getGlobals();
    const projectId = g.activeProject?.id || g.projectsDatabase?.[0]?.id;

    if (projectId) {
      const [kanban, logs, team, budget] = await Promise.all([
        projectsDynService.fetchKanban(projectId),
        projectsDynService.fetchLogs(projectId),
        projectsDynService.fetchTeam(projectId),
        projectsDynService.fetchBudget(projectId),
      ]);

      if (kanban.ok && kanban.data) store.projects.kanban[projectId] = kanban.data;
      if (logs.ok && logs.data) store.projects.logs[projectId] = logs.data;
      if (team.ok && team.data) store.projects.team[projectId] = team.data;
      if (budget.ok && budget.data) store.projects.budget[projectId] = budget.data;
    }

    markPage(store, 'projects', {
      source: projectId && store.projects.kanban[projectId] ? 'mixed' : 'fallback',
      loadedAt: new Date().toISOString(),
    });

    setLoading('projects', false);
    render.initDynProjects?.();
  }

  async function loadActivities() {
    setLoading('activities', true);
    markPage(store, 'activities', { source: 'loading' });

    const [list, stats, upcoming] = await Promise.all([
      activitiesService.fetchList(),
      activitiesService.fetchStats(),
      activitiesService.fetchUpcoming(5),
    ]);

    store.activities.list = list.data;
    store.activities.stats = stats.data;
    store.activities.upcoming = upcoming.data;

    const g = getGlobals();
    if (list.ok && list.data?.items) {
      const items = list.data.items;
      if (Array.isArray(items) && g.activitiesDatabase) {
        g.activitiesDatabase.splice(0, g.activitiesDatabase.length, ...items);
      }
    } else if (list.ok && Array.isArray(list.data) && g.activitiesDatabase) {
      g.activitiesDatabase.splice(0, g.activitiesDatabase.length, ...list.data);
    }

    markPage(store, 'activities', {
      source: list.ok ? 'mixed' : 'fallback',
      loadedAt: new Date().toISOString(),
    });

    setLoading('activities', false);
    render.initActivities?.();
  }

  async function loadDevices() {
    setLoading('devices', true);
    markPage(store, 'devices', { source: 'loading' });

    const g = getGlobals();
    const spaceId = g.__currentSpaceId || '310';

    const [twin, env, alerts] = await Promise.all([
      devicesService.fetchTwin(),
      devicesService.fetchEnvironment(spaceId),
      devicesService.fetchAlerts(spaceId),
    ]);

    store.devices.twin = twin.data;
    store.devices.environment[spaceId] = env.data;
    store.devices.alerts = alerts.data;

    if (twin.ok && twin.data) {
      applyDevicesTwin(g.deviceTwinState, twin.data);
    }

    markPage(store, 'devices', {
      source: twin.ok || env.ok ? 'mixed' : 'fallback',
      loadedAt: new Date().toISOString(),
    });

    setLoading('devices', false);
    render.initDevicesPage?.();
  }

  async function refreshAchievementsSubTab(subTabId) {
    const footer = await achievementsService.fetchFooterContext('achievements', subTabId);
    store.achievements.footerContext = footer.data;
    if (subTabId === 'exhibition') {
      const feed = await achievementsService.fetchBlockchainFeed();
      store.achievements.blockchainFeed = feed.data;
    }
    render.renderSubTabFooter?.(subTabId);
  }

  async function loadProjectDetail(projectId) {
    const [kanban, logs, team, budget] = await Promise.all([
      projectsDynService.fetchKanban(projectId),
      projectsDynService.fetchLogs(projectId),
      projectsDynService.fetchTeam(projectId),
      projectsDynService.fetchBudget(projectId),
    ]);
    if (kanban.ok && kanban.data) store.projects.kanban[projectId] = kanban.data;
    if (logs.ok && logs.data) store.projects.logs[projectId] = logs.data;
    if (team.ok && team.data) store.projects.team[projectId] = team.data;
    if (budget.ok && budget.data) store.projects.budget[projectId] = budget.data;
    // TODO: 当后端就绪时，用 store 数据驱动 renderKanban / renderDynLogs 等
  }

  async function loadSpaceEnvironment(spaceId) {
    const g = getGlobals();
    g.__currentSpaceId = spaceId;
    const env = await devicesService.fetchEnvironment(spaceId);
    store.devices.environment[spaceId] = env.data;
    if (env.ok && env.data) {
      const { temperature, humidity, co2Ppm, powerLoadKw } = env.data;
      const tempEl = document.getElementById('env-temp');
      const humiEl = document.getElementById('env-humi');
      const co2El = document.getElementById('env-co2');
      const loadEl = document.getElementById('env-load');
      if (temperature != null && tempEl) tempEl.textContent = String(temperature);
      if (humidity != null && humiEl) humiEl.textContent = String(humidity);
      if (co2Ppm != null && co2El) co2El.textContent = String(co2Ppm);
      if (powerLoadKw != null && loadEl) loadEl.textContent = String(powerLoadKw);
    }
  }

  const loaders = {
    overview: loadOverview,
    achievements: loadAchievements,
    projects: loadProjects,
    activities: loadActivities,
    devices: loadDevices,
  };

  async function loadPage(tabId, options = {}) {
    const fn = loaders[tabId];
    if (!fn) return;
    try {
      if (tabId === 'achievements') {
        await loadAchievements(options.subTab || 'exhibition');
      } else {
        await fn();
      }
    } catch (err) {
      console.warn(`[LabAPI] loadPage(${tabId}) failed`, err);
      markPage(store, tabId, { source: 'fallback', error: String(err.message || err) });
      setLoading(tabId, false);
    }
  }

  return {
    loadScreenData,
    loadPage,
    refreshAchievementsSubTab,
    loadProjectDetail,
    loadSpaceEnvironment,
    loaders,
  };
}
