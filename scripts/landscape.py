"""Rebuild the Q4 2026 charts offline. --fetch re-queries a mutable registry."""
import csv
import json
import sys
import time
from collections import Counter
from html import escape
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/landscape/2026-q4'
START, END = '2026-10-01', '2026-12-14'
SPAN = f'RANGE[{START}, {END}]'
FILTER = (f'AREA[StudyType]INTERVENTIONAL AND (AREA[StudyFirstPostDate]{SPAN} OR '
          f'AREA[ResultsFirstPostDate]{SPAN} OR (AREA[LastUpdatePostDate]{SPAN} AND '
          '(AREA[OverallStatus]TERMINATED OR AREA[OverallStatus]WITHDRAWN)))')
FIELDS = ('NCTId,BriefTitle,InterventionName,InterventionType,Phase,OverallStatus,'
          'StudyFirstPostDate,ResultsFirstPostDate,LastUpdatePostDate,LocationCountry,WhyStopped')


def read(name):
    with (OUT / name).open(encoding='utf8', newline='') as f:
        return list(csv.DictReader(f))


def fetch(terms):
    for offset in range(0, len(terms), 8):
        query = ' OR '.join(f'EXPANSION[None]"{t}"' for row in terms[offset:offset+8]
                            for t in row['intervention_names'].split('|'))
        params = {'query.intr': query, 'filter.advanced': FILTER, 'fields': FIELDS, 'pageSize': 500}
        while True:
            time.sleep(0.6)
            with urlopen('https://clinicaltrials.gov/api/v2/studies?' + urlencode(params), timeout=60) as r:
                page = json.load(r)
            yield from page['studies']
            if not page.get('nextPageToken'):
                break
            params['pageToken'] = page['nextPageToken']


def freeze(studies, terms):
    lookup = {name.lower(): row['family'] for row in terms for name in row['intervention_names'].split('|')}
    trials = {}
    for study in studies:
        x = study['protocolSection']
        names = sorted({t['name'] for t in x['armsInterventionsModule']['interventions']
                        if t['type'] in ('DRUG', 'BIOLOGICAL') and t['name'].lower() in lookup})
        if not names:
            continue
        status = x['statusModule']
        ident = x['identificationModule']
        nct = ident['nctId']
        countries = sorted({s['country'] for s in x.get('contactsLocationsModule', {}).get('locations', [])
                            if s.get('country')})
        trials[nct] = dict(
            nct=nct, title=ident['briefTitle'], interventions='|'.join(names),
            families='|'.join(sorted({lookup[t.lower()] for t in names})),
            phase='/'.join(x['designModule'].get('phases', [])) or 'Missing',
            status=status['overallStatus'], first_posted=status['studyFirstPostDateStruct']['date'],
            results_posted=status.get('resultsFirstPostDateStruct', {}).get('date', ''),
            last_update=status['lastUpdatePostDateStruct']['date'], countries='|'.join(countries),
            source='https://clinicaltrials.gov/study/' + nct)
    if not trials:
        raise ValueError('No trials returned')
    with (OUT / 'trials.csv').open('w', encoding='utf8', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=next(iter(trials.values())), lineterminator='\n')
        writer.writeheader()
        writer.writerows(trials[n] for n in sorted(trials))


def chart(key, title, items, note):
    height = 220 + len(items) * 61
    width = max(n for _, n in items)
    lines = [f'<svg xmlns="http://www.w3.org/2000/svg" width="900" height="{height}" viewBox="0 0 900 {height}" role="img">',
             f'<title>{title}</title>', '<rect width="100%" height="100%" fill="#f5f6f0"/>',
             '<g font-family="Arial,sans-serif" fill="#162d26">',
             '<text x="36" y="44" font-size="17" letter-spacing="2">PEPTIDE HORMONE   /   Q4 2026     •     OCT 1 – DEC 14</text>',
             f'<text x="36" y="100" font-size="36" font-weight="bold">{title}</text>']
    for i, (label, count) in enumerate(items):
        y = 151 + i * 61
        lines.extend([f'<text x="36" y="{y}" font-size="24">{escape(label)}</text>',
                      f'<rect x="240" y="{y-21}" width="545" height="22" rx="4" fill="#dee6dd"/>',
                      f'<rect x="240" y="{y-21}" width="{545*count/width:.2f}" height="22" rx="4" fill="#316b43"/>',
                      f'<text x="860" y="{y}" text-anchor="end" font-weight="bold" font-size="25">{count}</text>'])
    lines += [f'<text x="36" y="{height-62}" font-size="19">{note}</text>',
              f'<text x="36" y="{height-29}" font-size="18">ClinicalTrials.gov   /   peptidehormone.com/pipeline#q4-2026</text>',
              '</g></svg>']
    (OUT / (key + '.svg')).write_text('\n'.join(lines) + '\n', encoding='utf8')


def summarize(rows):
    if len({r['nct'] for r in rows}) != len(rows):
        raise ValueError('Duplicate NCT number')
    lookup = {name.lower(): row['family'] for row in read('terms.csv')
              for name in row['intervention_names'].split('|')}
    for row in rows:
        expected = {lookup[name.lower()] for name in row['interventions'].split('|')}
        if sorted(expected) != row['families'].split('|'):
            raise ValueError(f"Family mismatch for {row['nct']}")
        countries = row['countries'].split('|')
        if len(countries) != len(set(countries)):
            raise ValueError(f"Repeated location for {row['nct']}")
    phase = Counter(r['phase'] for r in rows)
    places = Counter(c for r in rows for c in r['countries'].split('|') if c)
    families = Counter(c for r in rows for c in r['families'].split('|'))
    def in_window(date):
        return START <= date <= END
    def events(r):
        return (in_window(r['first_posted']), in_window(r['results_posted']),
                in_window(r['last_update']) and r['status'] in ('TERMINATED', 'WITHDRAWN'))
    if not all(any(events(r)) for r in rows):
        raise ValueError('Out-of-scope record')
    new, results, stopped = map(sum, zip(*(events(r) for r in rows)))
    n = len(rows)
    phases = [('Not applicable' if p == 'NA' else 'Phase ' + p.replace('PHASE', ''), phase[p])
              for p in sorted(phase, key=lambda p: (p == 'NA', p))]
    top = sorted(places.items(), key=lambda pair: (-pair[1], pair[0]))[:6]
    located = sum(bool(r['countries']) for r in rows)
    chart('phases', 'Trials by registered phase', phases, f'{n} distinct trials in the catalog sample. Combined phases count once.')
    chart('locations', 'Most frequent study locations', top, f'{located} of {n} trials listed a location. Multinational trials appear in each location.')
    data = dict(total=n, new=new, results=results, stopped=stopped, located=located,
                places=len(places), families=dict(families.most_common()), phases=phases, locations=top)
    (ROOT / 'src/app/pipeline/q4-2026.json').write_text(json.dumps(data, indent=2) + '\n')


if __name__ == '__main__':
    if '--fetch' in sys.argv:
        terms = read('terms.csv')
        freeze(fetch(terms), terms)
    summarize(read('trials.csv'))
