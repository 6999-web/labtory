// ================= BACKEND DATASOURCE CONNECTOR =================
// 委托给 src/api 层；保留此函数供 legacy bundle 与 HTML 调用。

async function loadScreenDataFromBackend() {
  if (window.LabAPI?.loadScreenData) {
    return window.LabAPI.loadScreenData();
  }
  console.warn('[loadScreenDataFromBackend] LabAPI 未初始化');
  document.getElementById('sys-notification').textContent =
    '无法连通后端服务，已加载内置备用演示数据。';
  switchTab('overview');
}
