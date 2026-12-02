"""Freeze a Jekyll build of the 2025 site into /2025/ (see _redesign/HANDOFF.md, "Rebuilding /2025/").

Usage, from the repo root:
    git worktree add --detach /tmp/site-2025 d0e1ea1
    (cd /tmp/site-2025 && bundle exec jekyll build --baseurl /2025 -d /tmp/build-2025)
    python3 _redesign/tools/freeze_2025.py /tmp/build-2025 2025

It copies the build into the destination folder (which must not exist yet), removes robots.txt and sitemap.xml,
rewrites the theme's few root links (post links and /blog/ ignore the base URL) so they stay inside /2025/,
and adds a "Back to the present" link (bottom left, clear of the theme's back-to-top button) to every page.
"""
import os, re, shutil, sys

src, dst = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
base = '/' + os.path.basename(dst.rstrip('/')) + '/'          # e.g. /2025/
assert not os.path.exists(dst), f'{dst} already exists; remove it first'
shutil.copytree(src, dst)
for f in ['robots.txt', 'sitemap.xml']:
    if os.path.exists(dst + f):
        os.remove(dst + f)
tops = sorted(os.listdir(dst))
assert not any(n.startswith(('_', '.', '#', '~')) for n in tops), 'Jekyll would skip these: ' + str(tops)
names = '|'.join(re.escape(n) for n in tops if n != 'index.html')
root_rel = re.compile(r'(?<=["\'(])/(?!/|' + re.escape(base.strip('/')) + r'/)(' + names + r')(?=[/"\'?#)]|$)')
BACK = ('<a href="/" style="position:fixed;left:16px;bottom:16px;z-index:2147483647;padding:10px 16px;border-radius:999px;'
        'background:#1d1d1f;color:#fff;font:500 13px/1.2 -apple-system,BlinkMacSystemFont,\'Segoe UI\',sans-serif;text-decoration:none;'
        'box-shadow:0 8px 24px rgba(0,0,0,.25)">You’re in 2025 · Back to the present →</a>')
links = pages = 0
for dp, _, fs in os.walk(dst):
    for fn in fs:
        if not fn.endswith(('.html', '.xml', '.css', '.js')):
            continue
        p = os.path.join(dp, fn)
        t = open(p, encoding='utf-8').read()
        t, k = root_rel.subn(base + r'\1', t)
        links += k
        if fn.endswith('.html') and '</body>' in t:
            i = t.rindex('</body>')
            t = t[:i] + BACK + '\n' + t[i:]
            pages += 1
        open(p, 'w', encoding='utf-8').write(t)
print(f'froze {src} into {dst}: rewrote {links} root links, added the back link to {pages} pages')
