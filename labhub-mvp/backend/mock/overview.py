"""全景总览 KPI 与图表。"""

OVERVIEW_SUMMARY = {
    "projectsTotal": 128,
    "projectsWeeklyDelta": 8,
    "achievementsTotal": 356,
    "achievementsWeeklyDelta": 15,
    "activitiesTotal": 42,
    "activitiesWeeklyDelta": 6,
    "weeklyFeedCount": 23,
    "devicesOnline": 9,
    "devicesTotal": 10,
    "onlineRatePercent": 90,
    "roomsUsing": 2,
    "roomsVacant": 1,
    "roomsTotal": 3,
}

OVERVIEW_CHARTS = {
    "achievementsMonthly": {
        "labels": ["12月", "1月", "2月", "3月", "4月", "5月"],
        "series": [
            {"name": "论文", "data": [12, 15, 18, 22, 25, 28]},
            {"name": "专利", "data": [8, 10, 9, 14, 16, 18]},
        ],
    },
    "spaceUsage": {
        "labels": ["310实验室", "401会议室", "913会议室"],
        "data": [45, 30, 25],
    },
}

ACHIEVEMENTS_SUMMARY = {
    "total": 1356,
    "totalMoM": {"delta": 128, "percent": 10.44},
    "byCategory": {
        "papers": {"count": 468, "delta": 56, "percent": 13.59},
        "ip": {"count": 362, "delta": 38, "percent": 11.72},
        "competitions": {"count": 246, "delta": 26, "percent": 11.82},
        "projects": {"count": 280, "delta": 8, "percent": 2.94},
    },
    "distribution": {"labels": ["论文", "专利软著", "竞赛", "项目"], "data": [468, 362, 246, 280]},
    "trendMonthly": {
        "labels": ["12月", "1月", "2月", "3月", "4月", "5月"],
        "datasets": [
            {"label": "论文", "data": [38, 42, 45, 50, 55, 60]},
            {"label": "知产", "data": [28, 30, 32, 35, 38, 40]},
        ],
    },
    "recentFeed": [
        {"type": "paper", "title": "Multimodal Perception and Optimization...", "date": "2026-05-20", "badge": "已录用"},
        {"type": "ip", "title": "智芯方舟教育服务运营平台 V1.0", "date": "2026-05-18", "badge": "已登记"},
        {"type": "competition", "title": "全国大学生智能技术创新大赛2025", "date": "2025-04-20", "badge": "一等奖"},
    ],
}

BLOCKCHAIN_FEED = [
    {"hash": "0x8f4c39fa9e102bc0f0581d7f4b8a2e1d", "title": "论文成果存证", "time": "2026-05-24 09:12"},
    {"hash": "0x3c1a2e7d4f9b0c8e7f12a34b56c78d9e", "title": "软著登记上链", "time": "2026-05-23 16:45"},
    {"hash": "0x7d1f9b2c5e1a3b4c5d6e7f8a9b0c1d2e", "title": "竞赛获奖证书哈希", "time": "2026-05-22 11:30"},
    {"hash": "0xa8b3c5e1a2f3d4e5b6c7d8e9f0a1b2c3", "title": "项目阶段报告存证", "time": "2026-05-21 14:08"},
]

FOOTER_CONTEXT = {
    ("overview", "default"): {
        "mode": "carousel",
        "items": [
            {"title": "智能机器人高精控制算法研讨会", "date": "2026-05-19", "location": "310智能实验室"},
            {"title": "前沿计算机视觉技术分享会", "date": "2026-05-20", "location": "401多功能会议室"},
            {"title": "环境监控物联节点联调攻坚", "date": "2026-05-24", "location": "全空间"},
        ],
    },
    ("achievements", "exhibition"): {
        "mode": "blockchain_ticker",
        "items": [{"text": f"{row['title']} · {row['hash'][:10]}…"} for row in BLOCKCHAIN_FEED],
    },
    ("achievements", "papers"): {
        "mode": "kpi",
        "items": [{"label": "累计被引", "value": "1,286"}, {"label": "H-Index", "value": "24"}],
    },
    ("achievements", "patents"): {
        "mode": "kpi",
        "items": [{"label": "转化收益", "value": "¥ 128万"}, {"label": "答辩提醒", "value": "2 项待办"}],
    },
    ("achievements", "competitions"): {
        "mode": "kpi",
        "items": [{"label": "孵化项目", "value": "6"}, {"label": "国家级获奖", "value": "3"}],
    },
    ("achievements", "projects"): {
        "mode": "kpi",
        "items": [{"label": "CPU", "value": "42%"}, {"label": "GPU", "value": "68%"}, {"label": "存储", "value": "1.2TB"}],
    },
}
