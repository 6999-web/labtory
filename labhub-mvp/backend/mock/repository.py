from __future__ import annotations

import copy
from typing import Any

from mock import activities as act_data
from mock import devices as dev_data
from mock import overview as ov_data
from mock import projects_dyn as proj_dyn
from mock import screen as screen_data
from mock.projects_dyn import build_kanban


class MockRepository:
    """只读 mock 数据源，供各 router / service 调用。"""

    # —— 四库 ——
    def get_papers(self) -> list[dict[str, Any]]:
        return copy.deepcopy(screen_data.PAPERS)

    def get_intellectual_property(self) -> list[dict[str, Any]]:
        return copy.deepcopy(screen_data.INTELLECTUAL_PROPERTY)

    def get_competitions(self) -> list[dict[str, Any]]:
        return copy.deepcopy(screen_data.COMPETITIONS)

    def get_projects(self) -> list[dict[str, Any]]:
        return copy.deepcopy(screen_data.PROJECTS)

    def get_screen_data(self) -> dict[str, Any]:
        return {
            "papersDatabase": self.get_papers(),
            "ipDatabase": self.get_intellectual_property(),
            "compDatabase": self.get_competitions(),
            "projectsDatabase": self.get_projects(),
        }

    def get_project(self, project_id: str) -> dict[str, Any] | None:
        for row in screen_data.PROJECTS:
            if row["id"] == project_id:
                return copy.deepcopy(row)
        return None

    # —— 总览 ——
    def get_overview_summary(self) -> dict[str, Any]:
        return copy.deepcopy(ov_data.OVERVIEW_SUMMARY)

    def get_overview_charts(self) -> dict[str, Any]:
        return copy.deepcopy(ov_data.OVERVIEW_CHARTS)

    # —— 成果展览 ——
    def get_achievements_summary(self) -> dict[str, Any]:
        return copy.deepcopy(ov_data.ACHIEVEMENTS_SUMMARY)

    def get_blockchain_feed(self, limit: int = 20) -> dict[str, Any]:
        items = copy.deepcopy(ov_data.BLOCKCHAIN_FEED)[:limit]
        return {"items": items}

    def get_footer_context(self, tab: str, sub_tab: str | None) -> dict[str, Any]:
        key = (tab, sub_tab or "default")
        payload = ov_data.FOOTER_CONTEXT.get(key)
        if payload is None:
            payload = ov_data.FOOTER_CONTEXT.get((tab, "default"), {"mode": "empty", "items": []})
        return {"tab": tab, "subTab": sub_tab, **copy.deepcopy(payload)}

    # —— 活动 ——
    def list_activities(
        self,
        *,
        category: str | None = None,
        q: str | None = None,
        limit: int | None = None,
        page: int = 1,
        page_size: int = 20,
    ) -> dict[str, Any]:
        rows = copy.deepcopy(act_data.ACTIVITIES)
        if category:
            rows = [r for r in rows if r["category"] == category]
        if q:
            needle = q.lower()
            rows = [
                r
                for r in rows
                if needle in r["title"].lower() or needle in r.get("desc", "").lower()
            ]
        total = len(rows)
        if limit is not None:
            rows = rows[:limit]
        else:
            start = (page - 1) * page_size
            rows = rows[start : start + page_size]
        return {"items": rows, "total": total}

    def get_activity(self, activity_id: str) -> dict[str, Any] | None:
        for row in act_data.ACTIVITIES:
            if row["id"] == activity_id:
                return copy.deepcopy(row)
        return None

    def get_activities_stats(self) -> dict[str, Any]:
        return copy.deepcopy(act_data.ACTIVITIES_STATS)

    def get_activities_upcoming(self, limit: int = 5) -> dict[str, Any]:
        rows = sorted(act_data.ACTIVITIES, key=lambda r: r["date"], reverse=True)
        items = copy.deepcopy(rows[:limit])
        return {"items": items}

    # —— 项目动态 ——
    def get_project_kanban(self, project_id: str) -> dict[str, Any]:
        return build_kanban(project_id)

    def get_project_logs(self, project_id: str, limit: int = 50) -> dict[str, Any]:
        items = copy.deepcopy(proj_dyn.PROJECT_LOGS.get(project_id, []))[:limit]
        return {"items": items}

    def get_project_team(self, project_id: str) -> dict[str, Any]:
        members = copy.deepcopy(proj_dyn.TEAM_MEMBERS.get(project_id, []))
        return {"members": members}

    def get_project_budget(self, project_id: str) -> dict[str, Any]:
        budget = proj_dyn.PROJECT_BUDGETS.get(project_id)
        if budget is None:
            return {"total": "0", "spent": "0", "categories": []}
        return copy.deepcopy(budget)

    # —— 设备 ——
    def get_devices_twin(self) -> dict[str, Any]:
        return copy.deepcopy(dev_data.DEVICE_TWIN)

    def get_space_environment(self, space_id: str) -> dict[str, Any]:
        env = dev_data.SPACE_ENVIRONMENTS.get(space_id)
        if env is None:
            return {
                "spaceId": space_id,
                "temperature": 22.0,
                "humidity": 45.0,
                "co2Ppm": 400,
                "powerLoadKw": 1.0,
                "updatedAt": "2026-05-24T10:00:00+08:00",
            }
        return copy.deepcopy(env)

    def get_device_alerts(self, space_id: str | None = None, limit: int = 100) -> dict[str, Any]:
        items = copy.deepcopy(dev_data.DEVICE_ALERTS["items"])[:limit]
        if space_id:
            prefix = f"{space_id}-"
            items = [i for i in items if prefix in i.get("message", "")]
            if not items:
                items = copy.deepcopy(dev_data.DEVICE_ALERTS["items"])[:limit]
        return {"items": items}

    def get_telemetry_summary(self) -> dict[str, Any]:
        return copy.deepcopy(dev_data.TELEMETRY_SUMMARY)
