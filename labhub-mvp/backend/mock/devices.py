"""设备孪生与空间环境 — 与 code-artifact device-twin / devices 页对齐。"""

DEVICE_TWIN = {
    "devices": {
        "310-screen": {"name": "大屏控制系统", "location": "310实验室", "status": "在线", "icon": "fa-display", "colorClass": "text-emerald-400", "hexColor": "#00ff66"},
        "310-robot": {"name": "六轴协作机器人", "location": "310实验室", "status": "在线", "icon": "fa-robot", "colorClass": "text-emerald-400", "hexColor": "#00ff66"},
        "310-camera": {"name": "全景智能摄像头", "location": "310实验室", "status": "在线", "icon": "fa-video", "colorClass": "text-emerald-400", "hexColor": "#00ff66"},
        "310-printer": {"name": "工业级3D打印机", "location": "310实验室", "status": "使用中", "icon": "fa-print", "colorClass": "text-amber-400", "hexColor": "#ff9d00", "metrics": {"nozzleTemp": 230, "targetTemp": 230}},
        "401-screen": {"name": "中心大屏投影", "location": "401会议室", "status": "在线", "icon": "fa-display", "colorClass": "text-emerald-400", "hexColor": "#00ff66"},
        "401-terminal": {"name": "多功能会议终端", "location": "401会议室", "status": "使用中", "icon": "fa-video", "colorClass": "text-amber-400", "hexColor": "#ff9d00"},
        "401-camera": {"name": "高清红外摄像头", "location": "401会议室", "status": "在线", "icon": "fa-video", "colorClass": "text-emerald-400", "hexColor": "#00ff66"},
        "913-screen": {"name": "智能大屏终端", "location": "913会议室", "status": "空闲", "icon": "fa-display", "colorClass": "text-cyan-400", "hexColor": "#00f0ff"},
        "913-terminal": {"name": "高保真拾音终端", "location": "913会议室", "status": "空闲", "icon": "fa-microphone", "colorClass": "text-cyan-400", "hexColor": "#00f0ff"},
        "913-camera": {"name": "广角会议摄像头", "location": "913会议室", "status": "在线", "icon": "fa-video", "colorClass": "text-emerald-400", "hexColor": "#00ff66"},
    }
}

SPACE_ENVIRONMENTS = {
    "310": {"spaceId": "310", "temperature": 22.4, "humidity": 45.8, "co2Ppm": 412, "powerLoadKw": 1.84, "updatedAt": "2026-05-24T10:00:00+08:00"},
    "401": {"spaceId": "401", "temperature": 23.1, "humidity": 48.2, "co2Ppm": 438, "powerLoadKw": 0.92, "updatedAt": "2026-05-24T10:00:00+08:00"},
    "913": {"spaceId": "913", "temperature": 21.8, "humidity": 42.5, "co2Ppm": 398, "powerLoadKw": 0.65, "updatedAt": "2026-05-24T10:00:00+08:00"},
}

DEVICE_ALERTS = {
    "items": [
        {"time": "10:32:01", "level": "warn", "message": "310-robot 安全栅门检测到人员距阻拦区 1.5 米"},
        {"time": "10:28:44", "level": "info", "message": "310-printer 喷嘴温度稳定在 230°C"},
        {"time": "10:15:12", "level": "info", "message": "913-screen 进入空闲待机模式"},
        {"time": "09:58:33", "level": "warn", "message": "401-terminal 会议拾音增益自动调节至 1.2x"},
    ]
}

TELEMETRY_SUMMARY = {
    "indoorTempC": 22.4,
    "pingMs": 8,
    "networkStatus": "stable",
    "systemLabel": "系统正常",
}
