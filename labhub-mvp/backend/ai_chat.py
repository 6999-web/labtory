from sqlalchemy import desc, select
from sqlalchemy.orm import Session

import models
from app.config import get_settings
from mock.repository import MockRepository

_mock = MockRepository()


def answer_question(question: str, db: Session) -> dict:
    normalized = question.strip().lower()

    if get_settings().use_mock:
        return _answer_from_mock(normalized)

    if _contains_any(normalized, ("项目", "进展")):
        return _answer_projects(db)
    if _contains_any(normalized, ("竞赛", "获奖")):
        return _answer_competitions(db)
    if _contains_any(normalized, ("专利", "软著", "知识产权")):
        return _answer_intellectual_property(db)
    if _contains_any(normalized, ("论文", "成果")):
        return _answer_papers(db)

    return {
        "answer": (
            "智芯实验室数智中枢用于集中展示实验室论文、知识产权、竞赛获奖和项目进展等成果数据。"
            "你可以询问：最近有哪些论文成果、有哪些专利或软著、竞赛获奖情况、项目进展如何。"
        ),
        "intent": "lab_intro",
        "sources": [],
    }


def _answer_papers(db: Session) -> dict:
    papers = list(
        db.scalars(
            select(models.Paper).order_by(desc(models.Paper.date), models.Paper.sort_order).limit(3)
        )
    )
    if not papers:
        return _empty_answer("暂未查询到论文成果。")

    lines = ["最近 3 条论文成果："]
    for index, paper in enumerate(papers, start=1):
        lines.append(f"{index}. {paper.title}（{paper.type}，{paper.date}，{paper.author}）")

    return {
        "answer": "\n".join(lines),
        "intent": "achievement_query",
        "sources": [_source("paper", paper.id, paper.title) for paper in papers],
    }


def _answer_intellectual_property(db: Session) -> dict:
    items = list(
        db.scalars(
            select(models.IntellectualProperty)
            .order_by(desc(models.IntellectualProperty.date), models.IntellectualProperty.sort_order)
            .limit(3)
        )
    )
    if not items:
        return _empty_answer("暂未查询到知识产权成果。")

    lines = ["最近 3 条知识产权成果："]
    for index, item in enumerate(items, start=1):
        lines.append(f"{index}. {item.name}（{item.type}，编号：{item.code}，{item.date}）")

    return {
        "answer": "\n".join(lines),
        "intent": "achievement_query",
        "sources": [_source("intellectual_property", item.id, item.name) for item in items],
    }


def _answer_competitions(db: Session) -> dict:
    competitions = list(
        db.scalars(
            select(models.Competition)
            .order_by(desc(models.Competition.date), models.Competition.sort_order)
            .limit(3)
        )
    )
    if not competitions:
        return _empty_answer("暂未查询到竞赛获奖成果。")

    lines = ["最近 3 条竞赛成果："]
    for index, competition in enumerate(competitions, start=1):
        lines.append(
            f"{index}. {competition.name}（{competition.level}，{competition.prize}，"
            f"{competition.date}，{competition.status}）"
        )

    return {
        "answer": "\n".join(lines),
        "intent": "achievement_query",
        "sources": [_source("competition", competition.id, competition.name) for competition in competitions],
    }


def _answer_projects(db: Session) -> dict:
    projects = list(
        db.scalars(
            select(models.Project)
            .where(models.Project.status == "进行中")
            .order_by(desc(models.Project.progress), models.Project.sort_order)
        )
    )
    if not projects:
        return _empty_answer("暂未查询到进行中的项目。")

    lines = ["当前进行中的项目进展："]
    for index, project in enumerate(projects, start=1):
        lines.append(
            f"{index}. {project.name}（负责人：{project.leader}，进度：{project.progress}%）"
        )

    return {
        "answer": "\n".join(lines),
        "intent": "achievement_query",
        "sources": [_source("project", project.id, project.name) for project in projects],
    }


def _answer_from_mock(normalized: str) -> dict:
    if _contains_any(normalized, ("项目", "进展")):
        projects = [p for p in _mock.get_projects() if p.get("status") == "进行中"]
        if not projects:
            return _empty_answer("暂未查询到进行中的项目。")
        lines = ["当前进行中的项目进展："]
        for index, project in enumerate(projects, start=1):
            lines.append(
                f"{index}. {project['name']}（负责人：{project['leader']}，进度：{project['progress']}%）"
            )
        return {
            "answer": "\n".join(lines),
            "intent": "achievement_query",
            "sources": [_source("project", p["id"], p["name"]) for p in projects],
        }

    if _contains_any(normalized, ("竞赛", "获奖")):
        competitions = _mock.get_competitions()[:3]
        lines = ["最近 3 条竞赛成果："]
        for index, c in enumerate(competitions, start=1):
            lines.append(f"{index}. {c['name']}（{c['level']}，{c['prize']}，{c['date']}，{c['status']}）")
        return {
            "answer": "\n".join(lines),
            "intent": "achievement_query",
            "sources": [_source("competition", c["id"], c["name"]) for c in competitions],
        }

    if _contains_any(normalized, ("专利", "软著", "知识产权")):
        items = _mock.get_intellectual_property()[:3]
        lines = ["最近 3 条知识产权成果："]
        for index, item in enumerate(items, start=1):
            lines.append(f"{index}. {item['name']}（{item['type']}，编号：{item['code']}，{item['date']}）")
        return {
            "answer": "\n".join(lines),
            "intent": "achievement_query",
            "sources": [_source("intellectual_property", i["id"], i["name"]) for i in items],
        }

    if _contains_any(normalized, ("论文", "成果")):
        papers = _mock.get_papers()[:3]
        lines = ["最近 3 条论文成果："]
        for index, paper in enumerate(papers, start=1):
            lines.append(f"{index}. {paper['title']}（{paper['type']}，{paper['date']}，{paper['author']}）")
        return {
            "answer": "\n".join(lines),
            "intent": "achievement_query",
            "sources": [_source("paper", p["id"], p["title"]) for p in papers],
        }

    return {
        "answer": (
            "智芯实验室数智中枢用于集中展示实验室论文、知识产权、竞赛获奖和项目进展等成果数据。"
            "你可以询问：最近有哪些论文成果、有哪些专利或软著、竞赛获奖情况、项目进展如何。"
        ),
        "intent": "lab_intro",
        "sources": [],
    }


def _contains_any(text: str, keywords: tuple[str, ...]) -> bool:
    return any(keyword in text for keyword in keywords)


def _source(source_type: str, source_id: str, title: str) -> dict[str, str]:
    return {
        "type": source_type,
        "id": source_id,
        "title": title,
    }


def _empty_answer(answer: str) -> dict:
    return {
        "answer": answer,
        "intent": "achievement_query",
        "sources": [],
    }
