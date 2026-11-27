import json, sys, datetime, math
raw = json.load(open('01_sources/playlist_metadata/raw_playlist.json'))
URL = "https://www.youtube.com/playlist?list=PLk1fjOl39-53yooogv6RaJAK29mx7nz1d"
ents = raw['entries']
out = {"playlist_url": URL, "playlist_id": raw['id'], "playlist_title": raw.get('title'),
       "retrieved": datetime.date.today().isoformat(), "total_videos": len(ents),
       "total_duration_s": sum(e.get('duration') or 0 for e in ents),
       "min_75pct_chapters": math.ceil(len(ents)*0.75),
       "videos": [{"order": i, "video_id": e['id'], "title": e.get('title'), "duration_s": e.get('duration'),
                   "url": f"https://www.youtube.com/watch?v={e['id']}", "availability": e.get('availability') or "listed",
                   "captions": "unchecked"} for i, e in enumerate(ents, 1)]}
json.dump(out, open('01_sources/playlist_metadata/playlist.json','w'), ensure_ascii=False, indent=1)
print(out['total_videos'], out['min_75pct_chapters'], round(out['total_duration_s']/3600,1))
