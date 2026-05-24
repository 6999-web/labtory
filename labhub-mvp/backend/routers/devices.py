from fastapi import APIRouter, HTTPException, Query

from mock.repository import MockRepository
from schemas import DeviceAlertsOut, DevicesTwinOut, SpaceEnvironmentOut

router = APIRouter(tags=["devices"])
_repo = MockRepository()


@router.get("/api/devices/twin", response_model=DevicesTwinOut)
def devices_twin() -> DevicesTwinOut:
    return DevicesTwinOut.model_validate(_repo.get_devices_twin())


@router.get("/api/spaces/{space_id}/environment", response_model=SpaceEnvironmentOut)
def space_environment(space_id: str) -> SpaceEnvironmentOut:
    return SpaceEnvironmentOut.model_validate(_repo.get_space_environment(space_id))


@router.get("/api/devices/alerts", response_model=DeviceAlertsOut)
def device_alerts(
    spaceId: str | None = Query(None, alias="spaceId"),
    limit: int = Query(100, ge=1, le=500),
) -> DeviceAlertsOut:
    return DeviceAlertsOut.model_validate(_repo.get_device_alerts(spaceId, limit))


@router.patch("/api/devices/{device_id}/status")
def patch_device_status(device_id: str, body: dict) -> dict:
    twin = _repo.get_devices_twin()
    if device_id not in twin["devices"]:
        raise HTTPException(status_code=404, detail=f"device '{device_id}' not found")
    status = body.get("status")
    if not status:
        raise HTTPException(status_code=400, detail="status is required")
    return {"deviceId": device_id, "status": status, "accepted": True}


@router.post("/api/devices/{device_id}/commands")
def device_command(device_id: str, body: dict) -> dict:
    twin = _repo.get_devices_twin()
    if device_id not in twin["devices"]:
        raise HTTPException(status_code=404, detail=f"device '{device_id}' not found")
    return {"deviceId": device_id, "command": body.get("command"), "accepted": True}


@router.post("/api/devices/{device_id}/diagnostic")
def device_diagnostic(device_id: str) -> dict:
    twin = _repo.get_devices_twin()
    if device_id not in twin["devices"]:
        raise HTTPException(status_code=404, detail=f"device '{device_id}' not found")
    return {
        "deviceId": device_id,
        "passed": True,
        "report": [
            {"check": "network", "ok": True},
            {"check": "firmware", "ok": True},
            {"check": "sensors", "ok": True},
        ],
    }
