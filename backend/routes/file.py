from fastapi import APIRouter, HTTPException
import os
import hashlib
from mikrotik import get_mikrotik_api

router = APIRouter(prefix="/files", tags=["Files"])

HOTSPOT_DIR = "./hotspot"


def md5(data: bytes):
    return hashlib.md5(data).hexdigest()


def get_local_hotspot_files():
    files = {}
    for root, _, filenames in os.walk(HOTSPOT_DIR):
        for name in filenames:
            full_path = os.path.join(root, name)
            rel_path = os.path.relpath(full_path, HOTSPOT_DIR)
            mikrotik_path = f"hotspot/{rel_path.replace(os.sep, '/')}"
            with open(full_path, "rb") as f:
                files[mikrotik_path] = f.read()
    return files


@router.post("/sync")
def sync_hotspot_files():
    api_pool = get_mikrotik_api()
    api = api_pool.get_api()

    try:
        file_resource = api.get_resource("/file")

        remote_files = {
            f["name"]: f
            for f in file_resource.get()
            if f["name"].startswith("hotspot/")
        }

        local_files = get_local_hotspot_files()
        synced = []

        for path, content in local_files.items():
            local_hash = md5(content)

            if path in remote_files:
                remote_hash = remote_files[path].get("md5")
                if remote_hash == local_hash:
                    continue

                # RouterOS cannot overwrite files
                file_resource.remove(numbers=remote_files[path][".id"])

            file_resource.put(name=path, contents=content)
            synced.append(path)

        # Reload hotspot once after sync
        api.get_resource("/ip/hotspot").call("reload")

        return {
            "status": "success",
            "synced_files": synced,
            "count": len(synced),
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    finally:
        api_pool.disconnect()
