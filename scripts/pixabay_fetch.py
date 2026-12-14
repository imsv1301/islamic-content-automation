"""Fetch free Pixabay videos for a list of queries. Writes clips/<slug>_<n>.mp4 and clips/manifest.json."""
import json, os, sys, urllib.request, urllib.parse, urllib.error, re
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) SadqahMedia/1.0"}
def get(u):
    try:
        return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60)
    except urllib.error.HTTPError as e:
        print("HTTP", e.code, e.read()[:200].decode("utf8", "ignore")); raise
key = os.environ["PIXABAY_API_KEY"].strip()
print("key length", len(key))
job = json.load(open(sys.argv[1]))
queries = job.get("queries", [])
per = int(sys.argv[2]) if len(sys.argv) > 2 else 4
os.makedirs("clips", exist_ok=True)
man = []
for q in queries:
    url = "https://pixabay.com/api/videos/?" + urllib.parse.urlencode({"key": key, "q": q, "per_page": 20, "safesearch": "true", "order": "popular"})
    hits = json.load(get(url)).get("hits", [])
    slug = re.sub(r"[^a-z0-9]+", "-", q.lower()).strip("-")
    n = 0
    for h in hits:
        v = h["videos"].get("large") or h["videos"].get("medium")
        if not v or not v.get("url") or v.get("height", 0) < 720: continue
        fn = f"clips/{slug}_{n}.mp4"
        open(fn, "wb").write(get(v["url"]).read())
        man.append({"file": fn, "query": q, "id": h["id"], "page": h["pageURL"], "user": h["user"], "tags": h["tags"], "duration": h["duration"], "w": v["width"], "h": v["height"]})
        n += 1
        if n >= per: break
    print(q, "->", n, "clips")
# Optional {"commons": [...]}: free-licence photos and videos from Wikimedia Commons (credit author + licence in the post).
import time
for q in job.get("commons", []):
    api = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"action": "query", "format": "json", "generator": "search",
        "gsrsearch": q, "gsrnamespace": 6, "gsrlimit": 30, "prop": "imageinfo", "iiprop": "url|size|mime|extmetadata", "iiurlwidth": 2560})
    pages = sorted(json.load(get(api)).get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 0))
    slug = re.sub(r"[^a-z0-9]+", "-", q.lower()).strip("-")
    n = 0
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]; em = ii.get("extmetadata", {}); lic = em.get("LicenseShortName", {}).get("value", "")
        mime = ii.get("mime", "")
        if not re.match(r"(?i)(cc0|cc by|public domain)", lic) or "NC" in lic or "ND" in lic: continue
        if mime == "image/jpeg" and min(ii.get("width", 0), ii.get("height", 0)) >= 1200: url, ext = ii.get("thumburl") or ii["url"], "jpg"
        elif mime.startswith("video/") and ii.get("height", 0) >= 720 and ii.get("size", 10**10) < 150_000_000: url, ext = ii["url"], ii["url"].rsplit(".", 1)[-1]
        else: continue
        fn = f"clips/commons_{slug}_{n}.{ext}"
        try: data = get(url).read()
        except Exception as e: print("skip", p["title"], e); continue
        open(fn, "wb").write(data); time.sleep(1)
        author = re.sub(r"<[^>]+>", "", em.get("Artist", {}).get("value", "")).strip()[:80]
        man.append({"file": fn, "query": q, "title": p["title"], "page": ii.get("descriptionurl"), "user": author, "licence": lic, "w": ii.get("width"), "h": ii.get("height")})
        n += 1
        if n >= job.get("commons_per_query", 6): break
    print("commons", q, "->", n)
json.dump(man, open("clips/manifest.json", "w"), indent=1)
