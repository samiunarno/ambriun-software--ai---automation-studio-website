"""Check an isolated local Next production build against the private pre-rebrand inventory."""
import argparse
import html
import http.client
import json
from pathlib import Path
import re
import subprocess
import urllib.parse
import xml.etree.ElementTree as ET


def git(*args):
    return subprocess.check_output(['git', *args]).decode()


def baseline(path):
    return git('show', '7c39aa7:' + path)


def aliases(text):
    return re.findall(r"^    (?:slug: |aliasSlugs: \[)'([^']+)'", text, re.M)


def variants(value):
    return r'[\s._+%-]*'.join(re.escape(w) for w in re.split(r'[ ._-]+', value) if w)


def patterns():
    # Derive terms at runtime so the checklist itself contains no retired identities.
    original = json.loads(baseline('package.json'))['name'].split('-')[0]
    abbreviation = re.search(r'id="([a-z]+)-', baseline('components/BrandMark.tsx'))[1]
    items = [variants(original[:4] + ' ' + original[4:].rstrip('s')),
             r'\b' + variants(' '.join(abbreviation)) + r'\b']
    site = baseline('content/site.ts')
    work = baseline('content/work.ts')
    brief = git('ls-tree', '-r', '--name-only', '7c39aa7', 'public/assets').splitlines()[0]
    numbers = re.findall(r'\+88 ?0 ?(\d{10})', baseline(brief))
    assert len(set(numbers)) == 2
    for number in set(numbers):
        items.append(r'[\s()+.-]*'.join(number))
    for line in site.splitlines()[20:23]:
        url = re.search(r"'(https:[^']+)'", line)[1]
        items.append(re.escape(url))
        items.extend(re.findall(r'[a-zA-Z0-9]{12,}', url))
    address = re.search(r"shortAddress: '([^']+)'", site)[1]
    items.extend(variants(s.strip()) for s in address.split(',')[1:])
    logo_list = site.split('export const CLIENT_LOGOS = [')[1].split(']')[0]
    names = re.findall(r"'([^']+)'", logo_list)
    # Match people from both lists, excluding the unrelated plan titles between them.
    for collection, expected in [('TESTIMONIALS', 2), ('TEAM_MEMBERS', 8)]:
        group = site.split(f'export const {collection} = [')[1].split('export const ')[0]
        members = re.findall(r"name: '([^']+)'", group)
        assert len(members) == expected, collection
        names.extend(members)
    names += re.findall(r"client: '([^']+)'", work)
    names += [s.split(', ')[-1].removesuffix(' Ltd.') for s in re.findall(
        r"role: '([^']+)'", site.split('export const TESTIMONIALS = [')[1].split('] as const')[0])]
    names += [s.split('-')[0] for s in aliases(work)]
    items.extend(variants(s) for s in names)
    for text in (baseline('lib/validation.test.ts'), baseline('src/components/InteractiveWidgets.tsx')):
        items.extend(re.escape(s) for s in re.findall(r'[\w.]+@[a-z]+\.com', text))
    return sorted(set(items))


def check_release(port):
    if not Path('.next/BUILD_ID').exists():
        raise SystemExit('Build first.')
    patterns_list = patterns()
    search = re.compile('|'.join(patterns_list), re.I)
    entries = git('ls-files', '--cached', '--others', '--exclude-standard', '-z').strip('\0').split('\0')
    source = [Path(p) for p in entries if Path(p).is_file()]
    builds = [p for root in ('.next', 'out') for p in Path(root).rglob('*') if p.is_file()]
    failures = []

    def scan(name, value):
        for _ in range(2):
            value = urllib.parse.unquote(value)
        value = re.sub(r'\\u00([0-9a-fA-F]{2})', lambda m: chr(int(m[1], 16)), html.unescape(value))
        if search.search(value):
            failures.append(name)

    for label, paths in [('Repository', source), ('Production output', builds)]:
        before = len(failures)
        proc = subprocess.run(['rg', '--no-unicode', '--hidden', '--no-ignore', '-ail', '-f', '-', '--',
                               *map(str, paths)], input='\n'.join(patterns_list), text=True, capture_output=True)
        if proc.returncode not in (0, 1):
            raise RuntimeError(proc.stderr)
        failures.extend(proc.stdout.splitlines())
        for path in paths:
            scan(str(path), str(path))
            if path.suffix in {'.js', '.ts', '.tsx', '.mjs', '.json', '.svg', '.html', '.rsc', '.body', '.txt', '.md', '.css', '.xml', '.py'}:
                text = path.read_text(errors='replace')
                if '%' in text or '&#' in text or '\\u00' in text:
                    scan(str(path), text)
        print(f'{label} ({len(paths)} files) — {len(failures)-before} identity hits')

    def get(path):
        conn = http.client.HTTPConnection('127.0.0.1', port, timeout=20)
        conn.request('GET', path)
        res = conn.getresponse()
        body = res.read().decode()
        conn.close()
        scan('response ' + str(len(tested)), body)
        scan('headers ' + str(len(tested)), str(res.getheaders()))
        tested.append(res.status)
        return res, body

    before = len(failures)
    tested = []
    _, sitemap = get('/sitemap.xml')
    get('/robots.txt')
    paths = [urllib.parse.urlparse(node.text).path for node in ET.fromstring(sitemap).findall('.//{*}loc')]
    assert len(paths) == len(set(paths)) and '/' in paths
    titles = set()
    for path in paths:
        res, page = get(path)
        assert res.status == 200 and '<h1' in page and 'rel="canonical"' in page, path
        titles.add(re.search(r'<title>(.*?)</title>', page)[1])
    assert len(titles) == len(paths)
    for alias in aliases(baseline('content/work.ts')):
        response, _ = get('/work/' + alias)
        assert response.status == 308 and response.getheader('location') == '/work'
        assert response.getheader('x-robots-tag') == 'noindex'
    articles = aliases(baseline('content/insights.ts'))
    unpublished = ['/missing', '/insights', '/insights/missing']
    assert len(articles) % 2 == 0
    for slug, alias in zip(articles[::2], articles[1::2]):
        canonical, old = '/insights/' + slug, '/insights/' + alias
        if canonical in paths:
            response, _ = get(old)
            assert response.status == 308 and response.getheader('location') == canonical, old
        else:
            unpublished.extend([canonical, old])
    for path in unpublished:
        if path not in paths:
            response, page = get(path)
            assert response.status == 404 and 'noindex' in page, response.status
    print(f'Local release ({len(tested)} responses, {len(paths)} published pages) — {len(failures)-before} identity hits')
    if failures:
        raise SystemExit('Review matches in ' + ', '.join(set(failures)))
    print('PASS — no identity matches. Titles, redirects and noindex checks passed.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=3000)
    check_release(parser.parse_args().port)
