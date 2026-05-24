// ================= DEVICES FUNCTIONS =================
let activeSpaceId = '310';
let deviceTelemetryTimer = null;
let deviceLogTimer = null;
let activeTuningDeviceId = null;

const spaceEnvironmentalMetrics = {
  '310': { temp: 22.4, humi: 45.8, co2: 412, load: 1.84, tempRange: [22.0, 23.5], humiRange: [44.0, 48.0], co2Range: [400, 430], loadRange: [1.70, 2.10] },
  '401': { temp: 24.1, humi: 42.1, co2: 458, load: 0.92, tempRange: [23.5, 25.0], humiRange: [40.0, 44.0], co2Range: [440, 490], loadRange: [0.80, 1.20] },
  '913': { temp: 23.6, humi: 43.5, co2: 435, load: 1.15, tempRange: [23.0, 24.5], humiRange: [42.0, 45.0], co2Range: [420, 460], loadRange: [1.00, 1.40] }
};

function initDevicesPage() {
  selectSpace(activeSpaceId);
  if (deviceTelemetryTimer) clearInterval(deviceTelemetryTimer);
  deviceTelemetryTimer = setInterval(simulateEnvironmentalFluctuations, 2000);
  if (deviceLogTimer) clearInterval(deviceLogTimer);
  initWarningsLogTerminal();
  deviceLogTimer = setInterval(simulateWarningsLogStream, 3500);
}

function selectSpace(spaceId) {
  activeSpaceId = spaceId;
  const btns = document.querySelectorAll('.space-select-btn');
  btns.forEach(btn => {
    if (btn.id === `space-btn-${spaceId}`) {
      btn.className = "space-select-btn px-4 py-1 text-xs font-bold rounded border border-cyan-400/40 text-cyan-300 bg-cyan-950/40 shadow-[0_0_8px_rgba(0,240,255,0.15)]";
    } else {
      btn.className = "space-select-btn px-4 py-1 text-xs font-bold rounded border border-transparent text-slate-400 hover:text-cyan-300";
    }
  });
  
  const metrics = spaceEnvironmentalMetrics[spaceId];
  document.getElementById('env-temp').textContent = metrics.temp.toFixed(1);
  document.getElementById('env-humi').textContent = metrics.humi.toFixed(1);
  document.getElementById('env-co2').textContent = metrics.co2;
  document.getElementById('env-load').textContent = metrics.load.toFixed(2);
  
  renderSpaceDevices(spaceId);
  
  const tuningBox = document.getElementById('device-tuning-details');
  tuningBox.innerHTML = '<p class="text-[10px] text-slate-500 text-center">点击设备卡片的“控制设置”按钮对特定设备进行调试</p>';
  activeTuningDeviceId = null;

  if (window.LabAPI?.loadSpaceEnvironment) {
    void window.LabAPI.loadSpaceEnvironment(spaceId);
  }
}

function simulateEnvironmentalFluctuations() {
  const metrics = spaceEnvironmentalMetrics[activeSpaceId];
  if (!metrics) return;
  
  const bounce = (val, range, step) => {
    let n = val + (Math.random() - 0.5) * step;
    if (n < range[0]) n = range[0];
    if (n > range[1]) n = range[1];
    return n;
  };
  
  metrics.temp = bounce(metrics.temp, metrics.tempRange, 0.2);
  metrics.humi = bounce(metrics.humi, metrics.humiRange, 0.4);
  metrics.co2 = Math.round(bounce(metrics.co2, metrics.co2Range, 4));
  metrics.load = bounce(metrics.load, metrics.loadRange, 0.05);
  
  const tempElem = document.getElementById('env-temp');
  const humiElem = document.getElementById('env-humi');
  const co2Elem = document.getElementById('env-co2');
  const loadElem = document.getElementById('env-load');
  
  if (tempElem) tempElem.textContent = metrics.temp.toFixed(1);
  if (humiElem) humiElem.textContent = metrics.humi.toFixed(1);
  if (co2Elem) co2Elem.textContent = metrics.co2;
  if (loadElem) loadElem.textContent = metrics.load.toFixed(2);
}

function renderSpaceDevices(spaceId) {
  const container = document.getElementById('device-control-matrix');
  if (!container) return;
  container.innerHTML = '';
  
  const devKeys = Object.keys(deviceTwinState).filter(key => key.startsWith(spaceId));
  
  devKeys.forEach(key => {
    const dev = deviceTwinState[key];
    let bulletColor = '';
    if (dev.status === '在线') bulletColor = 'bg-emerald-500 shadow-[0_0_6px_#00ff66]';
    else if (dev.status === '使用中') bulletColor = 'bg-amber-500 shadow-[0_0_6px_#ff9d00]';
    else if (dev.status === '空闲') bulletColor = 'bg-cyan-400 shadow-[0_0_6px_#00f0ff]';
    else bulletColor = 'bg-slate-500';
    
    let telemetryHtml = '';
    if (key === '310-printer') {
      const progress = dev.status === '使用中' ? 72 : 0;
      telemetryHtml = `
        <div class="flex flex-col gap-1.5 text-[9px] text-slate-400">
          <div class="flex justify-between"><span>喷嘴温度</span><span class="font-cyber text-slate-200">224°C / 230°C</span></div>
          <div class="flex justify-between"><span>当前耗材</span><span class="text-slate-200">高分子 UHMWPE</span></div>
          <div class="flex justify-between items-center mt-1">
            <span>打印进度</span>
            <span class="font-cyber text-cyan-400 font-bold">${progress}%</span>
          </div>
          <div class="bg-slate-950 h-1 rounded-full overflow-hidden border border-cyan-500/10">
            <div class="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full" style="width: ${progress}%"></div>
          </div>
        </div>
      `;
    } else if (key === '310-robot') {
      const running = dev.status === '在线' || dev.status === '使用中';
      telemetryHtml = `
        <div class="flex flex-col gap-1.5 text-[9px] text-slate-400">
          <div class="flex justify-between"><span>安全边界</span><span class="text-emerald-400 font-bold">● 已激活</span></div>
          <div class="flex justify-between"><span>运行速度</span><span class="font-cyber text-slate-200">${running ? '120 mm/s' : '0 mm/s'}</span></div>
          <div class="flex justify-between"><span>关节角偏差</span><span class="font-cyber text-slate-200">${running ? '< 0.05°' : '0.00°'}</span></div>
        </div>
      `;
    } else if (key.endsWith('camera')) {
      const streamOn = dev.status !== '离线';
      telemetryHtml = `
        <div class="flex flex-col gap-1.5 text-[9px] text-slate-400">
          <div class="flex justify-between"><span>画质分辨率</span><span class="text-slate-200 font-cyber">${streamOn ? '4K (3840x2160)' : 'N/A'}</span></div>
          <div class="flex justify-between"><span>帧率码率</span><span class="text-slate-200 font-cyber">${streamOn ? '60 FPS / 8.5 Mbps' : 'N/A'}</span></div>
        </div>
      `;
    } else if (key.endsWith('screen')) {
      const screenOn = dev.status !== '离线';
      telemetryHtml = `
        <div class="flex flex-col gap-1.5 text-[9px] text-slate-400">
          <div class="flex justify-between"><span>当前信号源</span><span class="text-cyan-400 font-medium">${screenOn ? '中控 HDMI-1' : '未连接'}</span></div>
          <div class="flex justify-between"><span>背光亮度</span><span class="text-slate-200 font-cyber">${screenOn ? '85%' : '0%'}</span></div>
        </div>
      `;
    } else {
      telemetryHtml = `
        <div class="flex flex-col gap-1.5 text-[9px] text-slate-400">
          <div class="flex justify-between"><span>自检日志</span><span class="text-emerald-400 font-medium">健康状态 100%</span></div>
          <div class="flex justify-between"><span>在线时长</span><span class="font-cyber text-slate-200">${dev.status !== '离线' ? '12h 45m' : '0h 00m'}</span></div>
        </div>
      `;
    }
    
    const card = document.createElement('div');
    card.className = 'cyber-glow-border bg-cyberCard rounded-xl p-4 flex flex-col gap-3.5';
    card.innerHTML = `
      <div class="flex justify-between items-center border-b border-cyan-950/60 pb-2">
        <div class="flex items-center gap-2">
          <i class="fa-solid ${dev.icon} ${dev.colorClass} text-xs"></i>
          <h4 class="text-xs font-bold text-slate-200">${dev.name}</h4>
        </div>
        <span class="flex items-center gap-1.5 ${dev.colorClass} text-[9px] font-bold">
          <span class="w-1.5 h-1.5 rounded-full ${bulletColor}"></span> ${dev.status}
        </span>
      </div>
      
      <div class="flex-1">
        ${telemetryHtml}
      </div>
      
      <div class="grid grid-cols-3 gap-2 text-[9px] border-t border-cyan-950/55 pt-3">
        <button onclick="toggleDeviceState('${key}'); renderSpaceDevices('${spaceId}');" class="py-1 bg-slate-900 border border-cyan-500/20 hover:border-cyan-400 rounded text-slate-200 text-center font-semibold transition-all">状态切换</button>
        <button onclick="runDeviceDiagnostic('${key}')" class="py-1 bg-slate-900 border border-cyan-500/20 hover:border-cyan-400 rounded text-slate-200 text-center font-semibold transition-all">系统自检</button>
        <button onclick="openTuningConsole('${key}')" class="py-1 bg-slate-900 border border-cyan-500/20 hover:border-cyan-400 rounded text-slate-200 text-center font-semibold transition-all">参数控制</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function runDeviceDiagnostic(key) {
  const dev = deviceTwinState[key];
  if (!dev) return;
  const logBox = document.getElementById('device-warnings-log');
  if (!logBox) return;
  const timestamp = new Date().toLocaleTimeString('zh-CN', { hour12: false });
  const logs = [
    `[${timestamp}] INFO: Initiating system diagnostic for [${dev.name}]...`,
    `[${timestamp}] DIAG: Checking device power grids... OK.`,
    `[${timestamp}] DIAG: Reading internal CPU core temperatures... OK (38.5°C).`,
    `[${timestamp}] DIAG: Running driver test & loop checks... OK.`,
    `[${timestamp}] SUCCESS: Diagnostic complete. Device health index: 98.4/100.`
  ];
  logs.forEach(line => {
    const div = document.createElement('div');
    div.className = 'text-cyan-400';
    div.textContent = line;
    logBox.appendChild(div);
  });
  logBox.scrollTop = logBox.scrollHeight;
  document.getElementById('sys-notification').textContent = `已成功完成设备 [${dev.name}] 的系统自检测试！`;
}

function openTuningConsole(key) {
  activeTuningDeviceId = key;
  const dev = deviceTwinState[key];
  if (!dev) return;
  const tuningBox = document.getElementById('device-tuning-details');
  if (!tuningBox) return;
  
  if (key === '310-printer') {
    tuningBox.innerHTML = `
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center">
          <span class="text-slate-300 font-medium">目标挤出温度 (Target Temp)</span>
          <span id="tuning-print-temp-val" class="font-cyber font-bold text-cyan-400">230°C</span>
        </div>
        <input type="range" min="180" max="260" value="230" oninput="updatePrintTuningVal(this.value)" class="w-full h-1 bg-slate-950 rounded outline-none border border-cyan-500/25 cursor-pointer accent-cyan-400" />
        <p class="text-[9px] text-slate-500 mt-1">调整打印喷嘴工作基线以适应ABS, PLA 或 PE材料。</p>
      </div>
    `;
  } else if (key.endsWith('camera')) {
    tuningBox.innerHTML = `
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center">
          <span class="text-slate-300 font-medium">相机曝光增益 (Exposure Gain)</span>
          <span id="tuning-camera-gain-val" class="font-cyber font-bold text-cyan-400">1.2x</span>
        </div>
        <input type="range" min="0.5" max="3.0" step="0.1" value="1.2" oninput="updateCameraTuningVal(this.value)" class="w-full h-1 bg-slate-950 rounded outline-none border border-cyan-500/25 cursor-pointer accent-cyan-400" />
        <p class="text-[9px] text-slate-500 mt-1">调节相机的光圈/曝光增益，改善低照度红外下的清晰度。</p>
      </div>
    `;
  } else if (key.endsWith('screen')) {
    tuningBox.innerHTML = `
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center">
          <span class="text-slate-300 font-medium">大屏背光亮度 (Brightness)</span>
          <span id="tuning-screen-bright-val" class="font-cyber font-bold text-cyan-400">85%</span>
        </div>
        <input type="range" min="20" max="100" value="85" oninput="updateScreenTuningVal(this.value)" class="w-full h-1 bg-slate-950 rounded outline-none border border-cyan-500/25 cursor-pointer accent-cyan-400" />
        <p class="text-[9px] text-slate-500 mt-1">直接调整室内会议终端液晶面板背光强度。</p>
      </div>
    `;
  } else {
    tuningBox.innerHTML = `
      <div class="flex flex-col gap-2 text-center">
        <p class="text-slate-200">设备 [${dev.name}] 采用自适应控制</p>
        <p class="text-[9px] text-slate-500">该设备包含自控防碰撞及温度调节微型环，无需外部指令校正。</p>
      </div>
    `;
  }
}

function updatePrintTuningVal(v) {
  document.getElementById('tuning-print-temp-val').textContent = `${v}°C`;
  writeWarningLog(`参数指令: 3D打印机温度调整为 ${v}°C。`, 'command');
}
function updateCameraTuningVal(v) {
  document.getElementById('tuning-camera-gain-val').textContent = `${v}x`;
  writeWarningLog(`参数指令: 视频增益设定为 ${v}x。`, 'command');
}
function updateScreenTuningVal(v) {
  document.getElementById('tuning-screen-bright-val').textContent = `${v}%`;
  writeWarningLog(`参数指令: 投影面板亮度调整为 ${v}%。`, 'command');
}

function writeWarningLog(line, type = 'info') {
  const logBox = document.getElementById('device-warnings-log');
  if (!logBox) return;
  const timestamp = new Date().toLocaleTimeString('zh-CN', { hour12: false });
  const div = document.createElement('div');
  
  if (type === 'command') div.className = 'text-cyan-400 font-bold';
  else if (type === 'warn') div.className = 'text-amber-500 font-semibold';
  else if (type === 'error') div.className = 'text-red-500 animate-pulse font-bold';
  else div.className = 'text-slate-400';
  
  div.textContent = `[${timestamp}] ${line}`;
  logBox.appendChild(div);
  logBox.scrollTop = logBox.scrollHeight;
}

function initWarningsLogTerminal() {
  const logBox = document.getElementById('device-warnings-log');
  if (!logBox) return;
  logBox.innerHTML = '';
  const logs = [
    "SYSTEM: LabHub Device Operations Center initialized.",
    "SYSTEM: Real-time telemetry pipe connected successfully.",
    "INFO: 310-camera streaming frame rate: 60 FPS, resolution: 4K.",
    "INFO: 401-terminal conference codec: H.265 enabled.",
    "INFO: 310-printer idle queue empty."
  ];
  logs.forEach(l => writeWarningLog(l));
}

const randomTelemetryWarnings = [
  { text: "310-printer 喷嘴微差：温度波动约±0.4°C (正常)", type: "info" },
  { text: "913-camera 检测到室内照明突变，曝光参数自动补偿中", type: "info" },
  { text: "401-terminal 视频缓存轻微溢出，正在清理会话...", type: "info" },
  { text: "310-robot 安全光纤栅门检测到人员距阻拦区 1.5 米 (警告)", type: "warn" },
  { text: "913会议室 CO2浓度突破450ppm，启动新风自动排风机制", type: "warn" }
];

function simulateWarningsLogStream() {
  if (Math.random() > 0.65) {
    const item = randomTelemetryWarnings[Math.floor(Math.random() * randomTelemetryWarnings.length)];
    writeWarningLog(item.text, item.type);
  }
}
