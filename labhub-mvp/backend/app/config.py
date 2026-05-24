import os
from functools import lru_cache
from typing import Literal

DataSource = Literal["mock", "db"]


@lru_cache
def get_settings() -> "Settings":
    return Settings()


class Settings:
    """LabHub 运行配置；默认 mock，与 code-artifact 演示数据对齐。"""

    data_source: DataSource
    app_version: str
    cors_origins: list[str]

    def __init__(self) -> None:
        raw = os.getenv("LABHUB_DATA_SOURCE", "mock").strip().lower()
        self.data_source = "db" if raw == "db" else "mock"
        self.app_version = os.getenv("LABHUB_APP_VERSION", "0.3.0")
        self.cors_origins = [
            "null",
            "http://localhost",
            "http://127.0.0.1",
            "http://localhost:5500",
            "http://127.0.0.1:5500",
            "http://localhost:5173",
            "http://127.0.0.1:5173",
            "http://localhost:8080",
            "http://127.0.0.1:8080",
            "http://localhost:3000",
            "http://127.0.0.1:3000",
        ]

    @property
    def use_mock(self) -> bool:
        return self.data_source == "mock"
