"""Builds photos.json from the Photos/Digital and Photos/Film folders, newest first.

To add a photo, drop it into Photos/Digital or Photos/Film (names are case-sensitive online).

Date used for each photo (first one found wins):
  1. A date at the start of the file name, e.g. 2026-08-14-lake.jpg
  2. The "date taken" stored inside the photo (EXIF)
  3. The date the file was added to the repository
"""
import json, os, re, subprocess
from datetime import datetime
from urllib.parse import quote
from PIL import Image

GALLERIES = {"digital": "Photos/Digital", "film": "Photos/Film"}
EXTS = {".jpg", ".jpeg", ".png", ".webp"}


def load_dates():
    dates = {}
    try:
        with open("photo-dates.txt", encoding="utf-8") as fh:
            for line in fh:
                line = line.split("#")[0].strip()
                if not line:
                    continue
                name, _, when = line.rpartition(" ")
                try:
                    dates[name.strip()] = datetime.strptime(when.strip(), "%Y-%m-%d")
                except ValueError:
                    pass
    except FileNotFoundError:
        pass
    return dates


DATES = load_dates()


def name_date(filename):
    m = re.match(r"(\d{4})-(\d{2})-(\d{2})", filename)
    if m:
        try:
            return datetime(int(m[1]), int(m[2]), int(m[3]))
        except ValueError:
            return None
    return None


def exif_date(path):
    try:
        with Image.open(path) as im:
            exif = im.getexif()
            raw = exif.get_ifd(0x8769).get(0x9003) or exif.get(0x0132)
            if raw:
                return datetime.strptime(str(raw).strip(), "%Y:%m:%d %H:%M:%S")
    except Exception:
        pass
    return None


def git_date(path):
    try:
        out = subprocess.run(["git", "log", "-1", "--format=%ct", "--", path],
                             capture_output=True, text=True).stdout.strip()
        return datetime.fromtimestamp(int(out)) if out else None
    except Exception:
        return None


def ratio(path):
    try:
        with Image.open(path) as im:
            w, h = im.size
            if im.getexif().get(0x0112) in (5, 6, 7, 8):  # photo is stored rotated
                w, h = h, w
            return round(w / h, 4)
    except Exception:
        return 1.5


result = {}
for name, folder in GALLERIES.items():
    items = []
    if os.path.isdir(folder):
        for f in os.listdir(folder):
            stem, ext = os.path.splitext(f)
            if ext.lower() not in EXTS:
                continue
            path = f"{folder}/{f}"
            d = (name_date(f) or DATES.get(f) or exif_date(path) or git_date(path)
                 or datetime.fromtimestamp(os.path.getmtime(path)))
            alt = re.sub(r"^\d{4}-\d{2}-\d{2}[-_ ]*", "", stem).replace("-", " ").replace("_", " ").strip()
            items.append({"src": quote(path), "alt": alt or stem, "date": d.isoformat(), "ratio": ratio(path)})
    items.sort(key=lambda x: (x["date"], x["src"]), reverse=True)
    result[name] = items

with open("photos.json", "w", encoding="utf-8") as fh:
    json.dump(result, fh, indent=2)
print({k: len(v) for k, v in result.items()})
