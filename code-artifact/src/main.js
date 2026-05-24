import './styles.css';
import Chart from 'chart.js/auto';
import { createLabAPI } from './api/index.js';
import headerHtml from './partials/header.html?raw';
import navTabsHtml from './partials/nav-tabs.html?raw';
import achievementsSubnavHtml from './partials/achievements-subnav.html?raw';
import notificationHtml from './partials/notification.html?raw';
import overviewHtml from './partials/overview.html?raw';
import achievementsHtml from './partials/achievements.html?raw';
import projectsHtml from './partials/projects.html?raw';
import activitiesHtml from './partials/activities.html?raw';
import activitiesModalHtml from './partials/activities-modal.html?raw';
import devicesHtml from './partials/devices.html?raw';
import footerHtml from './partials/footer.html?raw';
import alertModalHtml from './partials/alert-modal.html?raw';
import 'virtual:legacy-bundle';

window.Chart = Chart;
window.LabAPI = createLabAPI();

const PARTIALS = [
  ['slot-header', headerHtml],
  ['slot-nav-tabs', navTabsHtml],
  ['slot-achievements-subnav', achievementsSubnavHtml],
  ['slot-notification', notificationHtml],
  ['slot-overview', overviewHtml],
  ['slot-achievements', achievementsHtml],
  ['slot-projects', projectsHtml],
  ['slot-activities', activitiesHtml],
  ['slot-activities-modal', activitiesModalHtml],
  ['slot-devices', devicesHtml],
  ['slot-footer', footerHtml],
  ['slot-alert-modal', alertModalHtml],
];

function mountPartials() {
  for (const [slotId, html] of PARTIALS) {
    const el = document.getElementById(slotId);
    if (el) el.innerHTML = html;
  }
}

function bindLabGlobals() {
  window.LabAPI.bindGlobals(() => ({
    papersDatabase: window.papersDatabase,
    ipDatabase: window.ipDatabase,
    compDatabase: window.compDatabase,
    projectsDatabase: window.projectsDatabase,
    activePaper: window.activePaper,
    activeIP: window.activeIP,
    activeProject: window.activeProject,
    activeComp: window.activeComp,
    deviceTwinState: window.deviceTwinState,
    activitiesDatabase: window.activitiesDatabase,
    kanbanTasks: window.kanbanTasks,
    teamMembers: window.teamMembers,
    __currentSpaceId: window.__currentSpaceId,
  }));
}

async function bootstrap() {
  mountPartials();
  bindLabGlobals();

  window.initTime();
  window.generateInitialLogs();
  window.simulateNetworkFluctuation();

  await window.LabAPI.bootstrap();
}

bootstrap();
