"""Rebuild assets/peaks.json, the named summits for the homepage's easter egg, from OpenStreetMap (Overpass API).

Usage, from the repo root: python3 tools/peaks.py
Writes one [name, lat, lon, elevation in m] row per summit, highest first.
Summit names are (c) OpenStreetMap contributors (ODbL); keep the credit in the page footer.
"""
import json, os, time, urllib.parse, urllib.request

W, E, S, N = -123.30, -122.86, 49.29, 49.47     # keep in sync with DEM in assets/site.js
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'peaks.json')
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
with open(OUT, 'w', encoding='utf-8') as f:
    f.write('[\n' + ',\n'.join(json.dumps(p, ensure_ascii=False) for p in peaks) + '\n]\n')
print(len(peaks), 'summits; wrote', os.path.normpath(OUT))
