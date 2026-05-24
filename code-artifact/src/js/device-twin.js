// ================= REAL-TIME DEVICE DIGITAL TWIN STATE ENGINE =================
const deviceTwinState = {
  '310-screen': { name: '大屏控制系统', location: '310实验室', status: '在线', icon: 'fa-display', colorClass: 'text-emerald-400', hexColor: '#00ff66' },
  '310-robot': { name: '六轴协作机器人', location: '310实验室', status: '在线', icon: 'fa-robot', colorClass: 'text-emerald-400', hexColor: '#00ff66' },
  '310-camera': { name: '全景智能摄像头', location: '310实验室', status: '在线', icon: 'fa-video', colorClass: 'text-emerald-400', hexColor: '#00ff66' },
  '310-printer': { name: '工业级3D打印机', location: '310实验室', status: '使用中', icon: 'fa-print', colorClass: 'text-amber-400', hexColor: '#ff9d00' },
  '401-screen': { name: '中心大屏投影', location: '401会议室', status: '在线', icon: 'fa-display', colorClass: 'text-emerald-400', hexColor: '#00ff66' },
  '401-terminal': { name: '多功能会议终端', location: '401会议室', status: '使用中', icon: 'fa-video', colorClass: 'text-amber-400', hexColor: '#ff9d00' },
  '401-camera': { name: '高清红外摄像头', location: '401会议室', status: '在线', icon: 'fa-video', colorClass: 'text-emerald-400', hexColor: '#00ff66' },
  '913-screen': { name: '智能大屏终端', location: '913会议室', status: '空闲', icon: 'fa-display', colorClass: 'text-cyan-400', hexColor: '#00f0ff' },
  '913-terminal': { name: '高保真拾音终端', location: '913会议室', status: '空闲', icon: 'fa-microphone', colorClass: 'text-cyan-400', hexColor: '#00f0ff' },
  '913-camera': { name: '广角会议摄像头', location: '913会议室', status: '在线', icon: 'fa-video', colorClass: 'text-emerald-400', hexColor: '#00ff66' },
};

const stateTransitions = {
  '在线': '使用中',
  '使用中': '空闲',
  '空闲': '离线',
  '离线': '在线'
};

const statusColors = {
  '在线': { textClass: 'text-emerald-400', hex: '#00ff66' },
  '使用中': { textClass: 'text-amber-400', hex: '#ff9d00' },
  '空闲': { textClass: 'text-cyan-400', hex: '#00f0ff' },
  '离线': { textClass: 'text-slate-500', hex: '#64748b' }
};

function toggleDeviceState(id) {
  const device = deviceTwinState[id];
  if (!device) return;

  const oldStatus = device.status;
  const newStatus = stateTransitions[oldStatus];
  
  device.status = newStatus;
  device.colorClass = statusColors[newStatus].textClass;
  device.hexColor = statusColors[newStatus].hex;

  const bulb = document.getElementById(`bulb-${id}`);
  const rect = document.getElementById(`rect-${id}`);
  const text = document.getElementById(`text-${id}`);

  if (bulb) {
    bulb.setAttribute('fill', device.hexColor);
    if (newStatus === '使用中') {
      bulb.classList.add('pulse-glow-cyan');
    } else {
      bulb.classList.remove('pulse-glow-cyan');
    }
  }
  if (rect) rect.setAttribute('stroke', device.hexColor);
  if (text) text.setAttribute('fill', device.hexColor);

  renderDeviceList();
  recalculateStats();

  const logMsg = `设备 [${device.name}] 状态由 {${oldStatus}} 变更为 {${newStatus}}。`;
  document.getElementById('sys-notification').textContent = logMsg;
}

function recalculateStats() {
  let totalDevices = Object.keys(deviceTwinState).length;
  let onlineCount = 0;

  let room310Busy = false;
  let room401Busy = false;
  let room913Busy = false;

  for (const [key, dev] of Object.entries(deviceTwinState)) {
    if (dev.status !== '离线') onlineCount++;
    if (dev.status === 'using' || dev.status === '使用中') {
      if (dev.location.includes('310')) room310Busy = true;
      if (dev.location.includes('401')) room401Busy = true;
      if (dev.location.includes('913')) room913Busy = true;
    }
  }

  const rate = Math.round((onlineCount / totalDevices) * 100);
  const counterElem = document.getElementById('stat-online-count');
  const rateElem = document.getElementById('stat-online-rate');
  if (counterElem) counterElem.textContent = onlineCount + 58; 
  if (rateElem) rateElem.textContent = `在线率 ${rate}%`;

  let roomsBusyCount = 0;
  if (room310Busy) roomsBusyCount++;
  if (room401Busy) roomsBusyCount++;
  if (room913Busy) roomsBusyCount++;

  let roomsVacantCount = 3 - roomsBusyCount;
  const usingElem = document.getElementById('stat-room-using');
  const vacantElem = document.getElementById('stat-room-vacant');
  const ratioElem = document.getElementById('stat-room-ratio');

  if (usingElem) usingElem.textContent = roomsBusyCount;
  if (vacantElem) vacantElem.textContent = roomsVacantCount;
  if (ratioElem) ratioElem.textContent = `${roomsBusyCount}/3`;
}

function renderDeviceList() {
  const container = document.getElementById('device-status-list');
  if (!container) return;
  container.innerHTML = '';

  const listOrder = ['310-printer', '310-robot', '310-camera', '913-screen'];
  listOrder.forEach(key => {
    const dev = deviceTwinState[key];
    let bulletColor = '';
    if (dev.status === '在线') bulletColor = 'bg-emerald-500 shadow-[0_0_6px_#00ff66]';
    else if (dev.status === '使用中') bulletColor = 'bg-amber-500 shadow-[0_0_6px_#ff9d00]';
    else if (dev.status === '空闲') bulletColor = 'bg-cyan-400 shadow-[0_0_6px_#00f0ff]';
    else bulletColor = 'bg-slate-500';

    const row = document.createElement('div');
    row.className = 'flex items-center justify-between text-xs bg-slate-950/10 p-2 rounded hover:bg-slate-950/45 border border-transparent hover:border-cyan-500/10 transition-all cursor-pointer';
    row.onclick = () => toggleDeviceState(key);
    row.innerHTML = `
      <div class="flex items-center gap-2">
        <i class="fa-solid ${dev.icon} ${dev.colorClass} text-[11px]"></i>
        <span class="text-slate-200 font-medium">${dev.name.replace('六轴协作','').replace('工业级','')}</span>
      </div>
      <div class="flex items-center gap-3.5">
        <span class="text-[10px] text-slate-500 font-medium">${dev.location}</span>
        <span class="flex items-center gap-1.5 ${dev.colorClass} text-[10px] font-bold">
          <span class="w-1.5 h-1.5 rounded-full ${bulletColor}"></span> ${dev.status}
        </span>
      </div>
    `;
    container.appendChild(row);
  });
}
