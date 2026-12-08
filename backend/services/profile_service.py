import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

PROFILE_PATH = BASE_DIR / "data" / "profile.json"


def get_profile():

    with open(PROFILE_PATH, "r", encoding="utf-8") as file:
        profile = json.load(file)

    return profile