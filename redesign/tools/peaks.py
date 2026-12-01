"""Rebuild PEAKS for redesign/index.html: named summits in the map area from OpenStreetMap (Overpass API).

Usage: python3 peaks.py [output_dir]            (default: a folder in the system temp dir)
Writes peaks.json and peaks.js (the [name, lat, lon, elevation] array to paste as PEAKS).
Summit names are (c) OpenStreetMap contributors (ODbL); keep the credit in the page footer.
"""
import json, os, sys, tempfile, time, urllib.parse, urllib.request

W, E, S, N = -123.30, -122.86, 49.29, 49.47     # keep in sync with DEM in index.html
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(tempfile.gettempdir(), 'north-shore-dem')
os.makedirs(out, exist_ok=True)
q = f'[out:json][timeout:25];node["natural"="peak"]["name"]({S},{W},{N},{E});out body;'
osm = None
for attempt in range(4):                          # the public server is often busy; retry a few times
    try:
        req = urllib.request.Request('https://overpass-api.de/api/interpreter', data=urllib.parse.urlencode({'data': q}).encode(),
                                     headers={'User-Agent': 'topo-map-builder/1.0'})
        with urllib.request.urlopen(req, timeout=60) as r:
            osm = json.load(r)
        break
    except Exception as ex:
        print('retrying:', ex)
        time.sleep(5)
assert osm, 'Overpass did not answer'
peaks = []
for el in osm['elements']:
    t = el.get('tags', {})
    try:
        ele = round(float(str(t.get('ele', '')).replace('m', '').replace(',', '').strip()))
    except ValueError:
        continue                                   # skip summits without a usable elevation
    peaks.append([t['name'].strip(), round(el['lat'], 5), round(el['lon'], 5), ele])
peaks.sort(key=lambda p: -p[3])
json.dump(peaks, open(os.path.join(out, 'peaks.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(out, 'peaks.js'), 'w').write(json.dumps(peaks, ensure_ascii=False, separators=(',', ':')))
print(len(peaks), 'summits; wrote', out)
