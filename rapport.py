#!/usr/bin/env python3
"""Rapport journalier du parc, PDF A4. Usage : rapport.py donnees.txt sortie.pdf [AAAA-MM-JJ = jour d'edition]
Entree : resultat (brut ou nettoye) de la requete SQL du planificateur. Aucune donnee n'est ecrite ailleurs que dans le PDF."""
import sys, re, json, os
from datetime import date, datetime, timedelta, timezone
from html import escape
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors as C
from reportlab.lib.styles import ParagraphStyle as PS
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate, PageTemplate, Frame, Paragraph, Table, TableStyle, Spacer, KeepTogether, Flowable
import arabic_reshaper
from bidi.algorithm import get_display

ICI = os.path.dirname(os.path.abspath(__file__))
pdfmetrics.registerFont(TTFont('DJ', os.path.join(ICI, 'DejaVuSans.ttf')))
FLT, LIEU = 'EL ISRAA Flotte', 'Hassi Messaoud'
TZ = timezone(timedelta(hours=1))  # Alger

# ---------------------------------------------------------------- lecture
def lire(p):
    t = open(p, encoding='utf-8').read()
    for _ in range(4):
        try: o = json.loads(t)
        except ValueError:
            m = re.search(r'<untrusted-data-[^>]+>\s*([\[{].*?)\s*</untrusted-data', t, re.S) or re.search(r'(\{\s*"records".*\})', t, re.S)
            if not m: raise SystemExit('Donnees illisibles')
            t = m.group(1); continue
        if isinstance(o, list) and o and isinstance(o[0], dict): o = o[0]
        if isinstance(o, dict):
            if 'records' in o:
                if not any(r.get('k') == 'mv' for r in o['records'] or []): raise SystemExit('Aucun vehicule dans les donnees : rapport non produit')
                return o
            t = o.get('j', o.get('result')); 
            if isinstance(t, (dict, list)): t = json.dumps(t)
            if not isinstance(t, str): raise SystemExit('Donnees illisibles')
            continue
        raise SystemExit('Donnees illisibles')
    raise SystemExit('Donnees illisibles')

nm = lambda s: re.sub(r'\s+', ' ', str(s or '').upper().strip())
key = lambda s: re.sub(r'[\s\-_./]', '', nm(s))
D = date.fromisoformat
num = lambda x: x is not None and x != '' and not isinstance(x, bool) and re.fullmatch(r'-?\d+(\.\d+)?', str(x)) is not None
F = lambda x: float(x) if num(x) else 0.0
def fmt(n, d=0):
    s = f'{n:,.{d}f}'.replace(',', '\u00a0').replace('.', ',')
    return s
km = lambda n: fmt(n) + '\u00a0km'
da = lambda n: fmt(n) + '\u00a0DA'
fd = lambda s: f'{s[8:10]}/{s[5:7]}/{s[:4]}' if s else ''
fj = lambda s: fd(s)[:5]
pl = lambda n, m, p=None: f'{n} {m if n < 2 else (p or m + "s")}'
isvid = lambda r: str(r.get('type') or '').lower() == 'vidange'
ispan = lambda r: r.get('type') == 'Panne'
noil = lambda h: re.sub(r'^0(\d)W', r'\1W', nm(h))
def nextkm(r):
    if num(r.get('pkm')): return F(r['pkm'])
    return F(r['km']) + F(r['int']) if isvid(r) and num(r.get('km')) and F(r.get('int')) else None
def lit(r):
    if num(r.get('lit')): return F(r['lit'])
    return F(r['mnt']) / F(r['prix']) if num(r.get('mnt')) and F(r.get('prix')) else None
def oper(r): return r['op'] if r.get('type') == 'Autre' and r.get('op') else ('Panne : ' + r['op'] if ispan(r) and r.get('op') else r.get('type') or '')
ordre = lambda r: (r.get('date') or '', r.get('heure') or '99', r.get('ts') or 0)
def modele(t): return ' '.join(w.upper() if re.search(r'\d', w) else w[:1].upper() + w[1:].lower() for w in str(t or '').split())

TYPF = {'filtre à huile': 'fh', 'filtre à carburant': 'fc', 'filtre à air': 'fa'}
FILTRE = {'fh': 'filtre à huile', 'fc': 'filtre à carburant', 'fa': 'filtre à air'}; PREP = 1500
class Parc:
    def __init__(s, o, avant=None):
        """avant=(ts_ms, date) : etat connu a ce moment-la"""
        rec = o['records'] or []
        g = lambda k: [r['d'] for r in rec if r['k'] == k]
        s.set = {'t1': 1000, 't2': 500, 'tol': 300, 'dj': 30, 'du': 7, 'saut': 1500, 'soc': 'SARL M S EL ISRAA', **(g('ms')[0] if g('ms') else {})}
        for k in ('t1', 't2', 'tol', 'dj', 'du', 'saut'): s.set[k] = F(s.set.get(k))
        s.mv, s.mf, s.mm, s.md, s.mk = g('mv'), g('mf'), g('mm'), g('md'), g('mk')
        if avant:
            ts, j = avant; ok = lambda r: (r['ts'] < ts) if r.get('ts') else (r.get('date') or '') < j
            s.mf, s.mm, s.md, s.mk = ([r for r in l if ok(r)] for l in (s.mf, s.mm, s.md, s.mk))
            s.mm = [{**r, 'rem': None} if ispan(r) and r.get('rem') and r['rem'] >= j else r for r in s.mm]
        s.noms = {p['id']: p.get('nom') or ('Administrateur' if p.get('role') == 'admin' else 'Utilisateur') for p in o.get('profils') or []}
        s.veh = {key(v['mat']): v for v in s.mv}
        s.lab = {}
        for r in s.mf + s.mm: s.lab.setdefault(key(r.get('mat')), r.get('mat'))
        for v in s.mv: s.lab[key(v['mat'])] = v['mat']
        s.lab.pop('', None)
        s.par = {k: [] for k in s.lab}
        for r in s.mf + s.mm:
            if key(r.get('mat')) in s.par: s.par[key(r['mat'])].append(r)
        for l in s.par.values(): l.sort(key=ordre)
    def mod(s, m): return modele((s.veh.get(key(m)) or {}).get('mod'))
    def qui(s, r): return s.noms.get(r.get('by'), 'Non précisé')
    def chauf(s, r):
        if r.get('drv') and isinstance(r['drv'], str): return r['drv']
        v = s.veh.get(key(r['mat'])) or {}; l = [d for d in v.get('drv') or [] if d and d.get('n')]
        if len(l) == 1: return l[0]['n']
        w = s.rot(v, r['date']); return v['drv'][w[0]]['n'] if w else ''
    def rot(s, v, j):
        a = v.get('rel') or []
        if not a or len([d for d in v.get('drv') or [] if d and d.get('n')]) < 2: return None
        b = a[0]
        for x in a:
            if x['d'] <= j: b = x
        q = (D(j) - D(b['d'])).days // 28
        return (b['w'] + q) % 2, (D(b['d']) + timedelta(28 * (q + 1))).isoformat()
    def kmact(s, k):
        l = [F(r['km']) for r in s.par[k] if num(r.get('km'))]; v = s.veh.get(k) or {}
        if num(v.get('km')): l.append(F(v['km']))
        return max(l) if l else None
    def filtres(s, k):
        """huile une vidange sur deux ; carburant a 20 000 km (30 000 si excellent), demande a la vidange d'avant, 1 000 km de tolerance ; air controle a chaque vidange (meme calcul que l'application)"""
        l = sorted((r for r in s.mm if key(r.get('mat')) == k and not ispan(r)), key=lambda r: (r['date'], round(F(r.get('km'))), r.get('ts') or 0))
        vd = {r['date'] for r in l if isvid(r)}; v = s.veh.get(k) or {}; o = v.get('pol'); fait = not o; c = der = fu = None
        a = lambda r, x: bool(r.get(x)) or TYPF.get(str(r.get('type') or '').lower()) == x
        def au(j): q = [F(r['km']) for r in s.par[k] if num(r.get('km')) and (r.get('date') or '') <= j]; return max(q) if q else None
        for r in l:
            w = isvid(r)
            if not w and r['date'] in vd: continue
            if o and not fait and (r.get('ts') or 0) > o['ts']: c, fait = 1 if o['n'] else 0, True
            J = [y for y in l if y['date'] == r['date']] if w else [r]; h = any(a(y, 'fh') for y in J); y = next((y for y in J if a(y, 'fc')), None)
            if y: fu = [F(r['km']) if num(r.get('km')) else au(r['date']), y.get('fcq') == 'x', y.get('ts') or 0]
            if w: der, c = r, 0 if h else 1
            elif h: c = 0
        if o and not fait: c = 1 if o['n'] else 0
        z = v.get('fcr')
        if z and num(z.get('km')) and F(z['km']) > 0 and (not fu or z['ts'] > fu[2]): fu = [F(z['km']), z.get('q') == 'x', z['ts']]
        if not der and not o: return None, []
        n = 1 if c else 0; f = ['fh'] if n else []
        if fu and fu[0] is not None:
            b = [x for x in (nextkm(der) if der else None, s.kmact(k)) if x is not None]
            it = (F(der.get('int')) if der and num(der.get('int')) else 0) or (F(v['int']) if num(v.get('int')) else 0) or F(s.set.get('int') or 8000)
            if b and fu[0] + (30000 if fu[1] else 20000) + 1000 < max(b) + it: f.append('fc')
        return n, f
    def afaire(s, k):
        if s.set.get('pol') is False: return 'Faire la vidange'
        n, f = s.filtres(k); return 'Vidange' if n is None else 'Vidange + ' + ' + '.join(FILTRE[x] for x in f) if f else 'Vidange simple'
    def points(s, j):
        o = []; S = s.set; s.prep = []
        add = lambda c, i, m, t, x, l, dep='': o.append(dict(c=c, i=f'{c}|{i}', m=m, t=t, x=x, l=l, dep=dep))
        for r in s.mm:
            if ispan(r) and not r.get('rem'):
                n = (D(j) - D(r['date'])).days
                add('Panne', r['id'], r['mat'], 'En panne' + (f' depuis {pl(n, "jour")}' if n > 0 else '') + (' : ' + r['op'] if r.get('op') else ''), 'Suivre la réparation' + (f" ({r['prest']})" if r.get('prest') else ''), 3, r['date'])
        for k, m in s.lab.items():
            l = [r for r in s.par[k] if r in s.mm]
            l.sort(key=lambda r: (r['date'], F(r.get('km')), r.get('ts') or 0))
            vv = [r for r in l if isvid(r)]; lv = [r for r in l if nextkm(r) is not None or r.get('pdate')]; lv = lv[-1] if lv else None
            if vv and vv[-1] is not lv and nextkm(vv[-1]) is None and not vv[-1].get('pdate'):
                add('Vidange', k, m, f"Vidange du {fd(vv[-1]['date'])} sans kilométrage", 'Saisir le kilométrage', 1, vv[-1]['date']); continue
            if not lv: continue
            nx, ka, lvl, t, dep = nextkm(lv), s.kmact(k), 0, '', ''
            if nx is not None and ka is not None:
                re_ = nx - ka
                if re_ <= PREP and s.set.get('pol') is not False: s.prep.append(s.filtres(k)[1])
                lvl = 4 if re_ < -S['tol'] else 3 if re_ <= 0 else 2 if re_ <= S['t2'] else 1 if re_ <= S['t1'] else 0
                t = (f'Dépassée de {km(-re_)}' if re_ < 0 else f'Reste {km(re_)}') + f', prévue à {km(nx)}'
                d = [r['date'] for r in s.par[k] if num(r.get('km')) and nx - F(r['km']) <= S['t1'] and r['date'] >= lv['date']]; dep = min(d) if d else ''
            if lv.get('pdate'):
                n = (D(lv['pdate']) - D(j)).days; l2 = 4 if n < 0 else 3 if n == 0 else 2 if n <= 7 else 1 if n <= 30 else 0
                if l2 > lvl: lvl, t, dep = l2, f"Prévue le {fd(lv['pdate'])}", (D(lv['pdate']) - timedelta(30)).isoformat()
            if lvl: add('Vidange', k, m, t, s.afaire(k), lvl, dep)
        cur = {}
        for d in s.md:
            k = (key(d['mat']), d.get('type'), nm(d.get('lib')) if d.get('type') == 'Autre' else '')
            if k not in cur or (d.get('dexp') or '') > (cur[k].get('dexp') or ''): cur[k] = d
        s.docs = cur
        for k, d in cur.items():
            if not d.get('dexp'): continue
            n = (D(d['dexp']) - D(j)).days; lvl = 4 if n < 0 else 3 if n == 0 else 2 if n <= S['du'] else 1 if n <= S['dj'] else 0
            if lvl: add('Document', '|'.join(map(str, k)), d['mat'], f"{d.get('lib') if d.get('type') == 'Autre' and d.get('lib') else d.get('type')} : " + (f'expiré depuis {pl(-n, "jour")}' if n < 0 else "expire aujourd'hui" if n == 0 else f'expire dans {pl(n, "jour")}') + f" ({fd(d['dexp'])})", 'Renouveler', lvl, (D(d['dexp']) - timedelta(int(S['dj']))).isoformat())
        for v in s.mv:
            w = s.rot(v, j)
            if w and (n := (D(w[1]) - D(j)).days) <= 3: add('Relève', key(v['mat']) + w[1], v['mat'], f"Le {fd(w[1])}, prise de service : {v['drv'][1 - w[0]]['n']}", 'Préparer la relève', 3 if n <= 1 else 1)
        for a, q, l in s.stock():
            if l: add('Stock', a['id'], a['nom'], 'Stock épuisé' if q <= 0 else f"Reste {fmt(q, 1 if q % 1 else 0)} {a.get('u') or ''}", 'Réapprovisionner', 3 if l > 1 else 1)
        return sorted(o, key=lambda p: (-p['l'], p['dep'] or '9'))
    def stock(s):
        arts = [x for x in s.mk if x.get('t') == 'a']; out = []
        for a in arts:
            mv = sorted((x for x in s.mk if x.get('t') == 'm' and x.get('art') == a['id']), key=lambda x: (x['date'], x.get('ts') or 0)); b = [x for x in mv if x.get('inv')]; b = b[-1] if b else None
            ap = lambda r: b and (r['date'], r.get('ts') or 0) > (b['date'], b.get('ts') or 0)
            q = F(b['q']) if b else 0
            for x in mv:
                if not x.get('inv') and (not b or ap(x)): q += F(x['q'])
            for r in s.mm:
                if r.get('nst') or ispan(r) or not ap(r): continue
                if a.get('cat') == 'huile':
                    if isvid(r) and noil(r.get('huile')) == noil(a.get('hu')): q -= F(r.get('qte'))
                elif a.get('cat') == 'filtre' and r.get(a.get('ft')):
                    c = [x for x in arts if x.get('cat') == 'filtre' and x.get('ft') == a['ft']]
                    p = next((x for x in c if x.get('mod') and nm(x['mod']) == nm((s.veh.get(key(r['mat'])) or {}).get('mod'))), None) or next((x for x in c if not x.get('mod')), None)
                    if p and p['id'] == a['id']: q -= 1
            out.append((a, round(q, 2), 0 if not b else 2 if q <= 0 else 1 if num(a.get('min')) and q <= F(a['min']) else 0))
        return out
    def controles(s, j):
        """donnees manquantes ou incoherentes"""
        o = []; d0 = (D(j) - timedelta(30)).isoformat()
        bad = []
        for k, l in s.par.items():
            q = [r for r in l if num(r.get('km')) and r['date'] >= d0]
            for a, b in zip(q, q[1:]):
                e = F(b['km']) - F(a['km']); n = max(1, (D(b['date']) - D(a['date'])).days)
                if e < 0 and a['date'] != b['date']: bad.append((b['date'], f"{s.lab[k]} : {km(F(a['km']))} le {fj(a['date'])} puis {km(F(b['km']))} le {fj(b['date'])}"))
                elif e > s.set['saut'] * n: bad.append((b['date'], f"{s.lab[k]} : + {km(e)} en {pl(n, 'jour')} (au {fj(b['date'])})"))
        bad = [t for _, t in sorted(bad, reverse=True)]
        L = lambda ks: [s.lab[k] for k in ks]
        o.append(('Compteurs incohérents', bad, 'Vérifier le relevé'))
        o.append(('Pleins sans montant', [f"{r['mat']} ({fj(r['date'])})" for r in s.mf if not num(r.get('mnt'))], 'Compléter'))
        o.append(('Interventions sans kilométrage', [f"{r['mat']} ({fj(r['date'])})" for r in s.mm if r.get('kmAtt') and not num(r.get('km'))], 'Compléter'))
        o.append(('Véhicules sans vidange enregistrée', L(k for k, l in s.par.items() if not any(isvid(r) for r in l)), 'Saisir la dernière vidange'))
        o.append(('Véhicules sans kilométrage', L(k for k in s.lab if s.kmact(k) is None), 'Relever le compteur'))
        ass = {key(d['mat']) for d in s.md if 'assurance' in str(d.get('type')).lower()}
        o.append(('Véhicules sans assurance enregistrée', L(k for k in s.lab if k not in ass), "Saisir l'assurance"))
        o.append(('Véhicules sans chauffeur', L(k for k in s.lab if not [d for d in (s.veh.get(k) or {}).get('drv') or [] if d and d.get('n')] and not (s.veh.get(k) or {}).get('cond')), 'Affecter un chauffeur'))
        return [x for x in o if x[1]]
    def bilan(s, a, b):
        f = [r for r in s.mf if a <= r['date'] <= b]; m = [r for r in s.mm if a <= r['date'] <= b]
        V = {}
        for r in f: V[key(r['mat'])] = V.get(key(r['mat']), 0) + F(r.get('mnt'))
        for r in m: V[key(r['mat'])] = V.get(key(r['mat']), 0) + F(r.get('cout'))
        tf, tm = sum(F(r.get('mnt')) for r in f), sum(F(r.get('cout')) for r in m)
        return dict(tot=tf + tm, tf=tf, tm=tm, L=sum(lit(r) or 0 for r in f), np=len(f), nv=sum(isvid(r) for r in m), pan=sum(ispan(r) for r in m), V=V)

# ---------------------------------------------------------------- PDF
N, G, L, HB, LB, RED, ORG = map(C.HexColor, ('#0b2545', '#617089', '#b0bbcb', '#e2e8f1', '#f2f5f9', '#b21826', '#965200'))
W, H = A4; X = 14 * mm; CW = W - 2 * X
AR = re.compile(r'[\u0590-\u08ff][\u0590-\u08ff\s\u200c-\u200f]*[\u0590-\u08ff]|[\u0590-\u08ff]')
def ar(m):
    """texte arabe : lignes courtes insecables, pour garder l'ordre des mots"""
    l = ['']
    for w in m.group(0).split():
        if l[-1] and len(l[-1]) + len(w) > 23: l.append(w)
        else: l[-1] = (l[-1] + ' ' + w).strip()
    return '<br/>'.join('<font name="DJ">' + get_display(arabic_reshaper.reshape(x)).replace(' ', '\u00a0') + '</font>' for x in l)
def tx(t): return AR.sub(ar, escape(str(t)).replace('\n', '<br/>'))
base = PS('b', fontName='Helvetica', fontSize=8.8, leading=10.8, textColor=C.HexColor('#141e2d'))
sty = lambda **k: PS('x', parent=base, **k)
B, HD, R_, CE = sty(fontName='Helvetica-Bold', textColor=N), sty(fontName='Helvetica-Bold', textColor=N, fontSize=8.4), sty(alignment=2), sty(alignment=1)
P = lambda t, st=base: Paragraph(tx(t), st)
H2 = sty(fontName='Helvetica-Bold', fontSize=10.5, leading=13, textColor=N, spaceBefore=11, spaceAfter=4)
grid = [('GRID', (0, 0), (-1, -1), .5, L), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('TOPPADDING', (0, 0), (-1, -1), 2.6), ('BOTTOMPADDING', (0, 0), (-1, -1), 3.4), ('LEFTPADDING', (0, 0), (-1, -1), 5.5), ('RIGHTPADDING', (0, 0), (-1, -1), 5.5)]
def al(i, a, st): return PS('a', parent=st, alignment={'r': 2, 'c': 1}.get(a[i], 0)) if a else st
def tab(head, rows, w, a='', foot=None, bold=(0,)):
    a = a or 'l' * len(w); w = [x * mm for x in w]; w = [x * CW / sum(w) for x in w]
    d = [[P(c, al(i, a, HD)) for i, c in enumerate(head)]] + [[c if isinstance(c, Paragraph) else P(c, al(i, a, B if i in bold else base)) for i, c in enumerate(r)] for r in rows]
    st = grid + [('BACKGROUND', (0, 0), (-1, 0), HB)]
    if foot: d.append([P(c, al(i, a, B)) for i, c in enumerate(foot)]); st.append(('BACKGROUND', (0, -1), (-1, -1), LB))
    return Table(d, colWidths=w, repeatRows=1, style=TableStyle(st))
def kv(rows):
    e = 36 * mm; d = []; st = list(grid) + [('BACKGROUND', (0, 0), (0, -1), LB)]
    for i, r in enumerate(rows):
        d.append([P(r[0], B), P(r[1])] + ([P(r[2], B), P(r[3])] if len(r) > 2 else ['', '']))
        st.append(('SPAN', (1, i), (3, i)) if len(r) == 2 else ('BACKGROUND', (2, i), (2, i), LB))
    return Table(d, colWidths=[e, CW / 2 - e] * 2, style=TableStyle(st))
neant = lambda t: Table([[P(t, sty(textColor=G))]], colWidths=[CW], style=TableStyle(grid))
class Fin(Flowable):
    """observations + signatures, colle en bas de page"""
    MIN = 78 * mm
    def __init__(s, n): super().__init__(); s.n = n
    def wrap(s, w, h): s.h = max(s.MIN, min(h, 1e6)); return w, s.h if h >= s.MIN else s.MIN
    def draw(s):
        c = s.canv; bas = 45 * mm; c.setFillColor(N); c.setFont('Helvetica-Bold', 10.5); y = s.h - 6 * mm; c.drawString(0, y, f'{s.n}. Observations et décisions')
        t = y - 2 * mm; b = max(bas, t - 44 * mm); c.setStrokeColor(L); c.setLineWidth(.5); c.rect(0, b, CW, t - b); c.setDash(1, 3); q = t - 7 * mm
        while q > b + 2 * mm: c.line(3 * mm, q, CW - 3 * mm, q); q -= 7 * mm
        c.setDash(); c.setFillColor(C.HexColor('#141e2d')); c.setFont('Helvetica', 9); c.drawString(0, 38 * mm, f'Fait à {LIEU}, le ....... / ....... / ...............')
        g = 5 * mm; w = (CW - 2 * g) / 3
        for i, (a, z) in enumerate((('Établi par', 'Nom et signature'), ('Vérifié par', 'Nom, signature et cachet'), ('Approuvé par', 'Nom, signature et cachet'))):
            x = i * (w + g); c.rect(x, 2 * mm, w, 32 * mm); c.setFillColor(LB); c.rect(x, 27 * mm, w, 7 * mm, fill=1); c.setFillColor(N); c.setFont('Helvetica-Bold', 8.8); c.drawCentredString(x + w / 2, 29.3 * mm, a); c.setFillColor(G); c.setFont('Helvetica', 7); c.drawCentredString(x + w / 2, 23.3 * mm, z)

def faire(o, sortie, auj, maint):
    j = auj.isoformat(); h = (auj - timedelta(1)).isoformat(); parc = Parc(o); S = parc.set
    cut = datetime.combine(auj - timedelta(1), datetime.min.time(), TZ) + timedelta(hours=7, minutes=30)
    av = Parc(o, (cut.timestamp() * 1000, h)); vieux = av.points(h); pts = parc.points(j); K = {p['i'] for p in pts}; KV = {p['i'] for p in vieux}
    regl = [p for p in vieux if p['i'] not in K]; neuf = [p for p in pts if p['i'] not in KV]; encours = len(pts) - len(neuf)
    f = sorted((r for r in parc.mf if r['date'] == h), key=ordre); m = [r for r in parc.mm if r['date'] == h]; rp = [r for r in parc.mm if ispan(r) and r.get('rem') == h]
    npan = len({key(r['mat']) for r in parc.mm if ispan(r) and not r.get('rem')}); nv = len(parc.lab); urg = sum(p['l'] >= 3 for p in pts)
    mois = parc.bilan(h[:7] + '-01', h); jr = parc.bilan(h, h); ctl = parc.controles(j); ref = 'RJ-' + h.replace('-', ''); Lt = jr['L']; dim = auj.weekday() == 6
    JR = 'lundi mardi mercredi jeudi vendredi samedi dimanche'.split(); MO = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(); dh = D(h); long_ = f'{JR[dh.weekday()]} {dh.day} {MO[dh.month - 1]} {dh.year}'
    q = [(t, sum(x in f for f in parc.prep)) for x, t in (('fh', 'à huile'), ('fc', 'à carburant'), ('fa', 'à air'))]; q = ', '.join(f'{c} {t}' for t, c in q if c)
    prepa = f'{pl(len(parc.prep), "vidange")} (moins de {km(PREP)} ou en retard)' + (f'. Filtres : {q}' if q else '') if parc.prep else ''
    n = [0]
    def ti(t): n[0] += 1; return Paragraph(tx(f'{n[0]}. {t}'), H2)
    sec = lambda t, *c: [KeepTogether([ti(t), *c])] if len(c) == 1 and isinstance(c[0], Table) and len(c[0]._cellvalues) < 14 else [ti(t), *c]
    E = [Paragraph('RAPPORT JOURNALIER DE LA FLOTTE', sty(fontName='Helvetica-Bold', fontSize=15, leading=19, textColor=N)), Paragraph(tx('Journée du ' + long_), sty(fontSize=11, leading=15, textColor=G, spaceAfter=5))]
    E.append(Table([[P(a, B), P(b)] for a, b in (('Destinataire :', 'La direction'), ('Émetteur :', f'{FLT}, {LIEU}'), ('Objet :', 'Activité de la journée et points à surveiller' + (', bilan de la semaine' if dim else '')))], colWidths=[27 * mm, CW - 27 * mm], style=TableStyle([('LEFTPADDING', (0, 0), (-1, -1), 0), ('TOPPADDING', (0, 0), (-1, -1), 1), ('BOTTOMPADDING', (0, 0), (-1, -1), 1.5)])))
    E += sec('Synthèse', kv([('Véhicules', str(nv), 'En panne', str(npan) if npan else 'Aucun'), ('Disponibilité', f'{fmt((nv - npan) / max(nv, 1) * 100, 1 if npan else 0)} % ({nv - npan} véhicules)', 'Points à surveiller', f'{len(pts)}' + (f' dont {pl(urg, "urgent")}' if urg else '') if pts else 'Aucun'),
        ('Pleins', f'{len(f)} · {fmt(Lt, 1)} L' if f else 'Aucun', 'Interventions', str(len(m)) if m else 'Aucune'), ('Dépenses du jour', da(jr['tot']), 'Cumul du mois', da(mois['tot'])), ('Depuis hier', f'{pl(len(regl), "point réglé", "points réglés")} · {pl(len(neuf), "nouveau", "nouveaux")} · {encours} toujours en cours')] + ([('À préparer', prepa)] if prepa else [])))
    pr = lambda l: P('Urgente', sty(fontName='Helvetica-Bold', textColor=RED, alignment=1)) if l >= 3 else P('Haute', sty(fontName='Helvetica-Bold', textColor=ORG, alignment=1)) if l == 2 else P('À prévoir', CE)
    NK = {p['i'] for p in neuf}
    sv = sum(not any(isvid(r) for r in l) for l in parc.par.values()); sa = sum(t.startswith('Véhicules sans assurance') and len(l) for t, l, _ in ctl)
    lim = ' ; '.join(([f'vidange non suivie pour {sv} véhicules sur {nv}'] if sv else []) + ([f'assurance non enregistrée pour {sa} véhicules sur {nv}'] if sa else []))
    E += sec(f'Points à surveiller au {fd(j)}', tab(['N°', 'Rubrique', 'Véhicule / article', 'Constat', 'Action à prévoir', 'Signalé', 'Priorité'], [[str(i + 1), p['c'], p['m'], p['t'], p['x'], 'Nouveau' if p['i'] in NK else fj(p['dep']) if p['dep'] else '', pr(p['l'])] for i, p in enumerate(pts)], [8, 19, 31, 57, 31, 17, 19], 'cllllcc', bold=(2,)) if pts else neant('Néant : aucune alerte dans les données enregistrées.'))
    if lim: E.append(Paragraph(tx(f'Limites : {lim} (voir « Données à compléter »).'), sty(fontName='Helvetica-Oblique', fontSize=8, leading=10, textColor=ORG, spaceBefore=3)))
    if regl:
        def com(p):
            k = p['i'].split('|')
            if p['c'] == 'Vidange':
                l = [r for r in parc.par.get(k[1], []) if isvid(r) and r not in av.mm and num(r.get('km'))]
                if l: return f"Vidange faite le {fd(l[-1]['date'])} à {km(F(l[-1]['km']))}" + (f" ({l[-1]['prest']})" if l[-1].get('prest') else '')
            if p['c'] == 'Panne':
                r = next((r for r in parc.mm if r['id'] == k[1]), None)
                if r and r.get('rem'): return f"Remis en service le {fd(r['rem'])}" + (f" ({da(F(r['cout']))})" if num(r.get('cout')) else '')
            if p['c'] == 'Document':
                d = parc.docs.get(tuple(k[1:])); 
                if d and d.get('dexp'): return f"Renouvelé jusqu'au {fd(d['dexp'])}"
            return 'Soldé ou corrigé'
        E += sec('Points réglés depuis le rapport précédent', tab(['Rubrique', 'Véhicule / article', 'Constat précédent', 'Suite donnée'], [[p['c'], p['m'], p['t'], com(p)] for p in regl], [20, 32, 65, 65], bold=(1,)))
    E += sec(f'Carburant du {fd(h)}', tab(['Matricule', 'Modèle', 'Chauffeur', 'Km', 'Litres', 'Montant (DA)', 'Saisi par'], [[r['mat'], parc.mod(r['mat']) or '—', parc.chauf(r) or '—', fmt(F(r['km'])) if num(r.get('km')) else '—', fmt(lit(r), 1) if lit(r) is not None else '—', fmt(F(r['mnt'])) if num(r.get('mnt')) else 'En attente', parc.qui(r)] for r in f], [32, 31, 34, 18, 15, 25, 27], 'lllrrrl', ['TOTAL', '', '', '', fmt(Lt, 1), fmt(jr['tf']), '']) if f else neant('Néant. Aucun plein enregistré pour cette journée.'))
    em = [[r['mat'], oper(r), fmt(F(r['km'])) if num(r.get('km')) else 'En attente' if r.get('kmAtt') else '—', r.get('prest') or '—', fmt(F(r['cout'])) if num(r.get('cout')) else '—', parc.qui(r)] for r in m] + [[r['mat'], 'Remis en service' + (f" (coût {da(F(r['cout']))})" if num(r.get('cout')) and r['date'] != h else '') + (' : ' + r['op'] if r.get('op') else ''), '—', r.get('prest') or '—', '—', parc.qui(r)] for r in rp]
    E += sec(f'Entretien et pannes du {fd(h)}', tab(['Matricule', 'Opération', 'Km', 'Prestataire', 'Coût (DA)', 'Saisi par'], em, [32, 54, 18, 30, 21, 27], 'llrlrl', ['TOTAL', '', '', '', fmt(jr['tm']) if any(num(r.get('cout')) for r in m) else 'Non saisi', '']) if em else neant('Néant. Aucune intervention enregistrée pour cette journée.'))
    sem = None
    if dim:
        a1, b1 = (auj - timedelta(7)).isoformat(), h; a0, b0 = (auj - timedelta(14)).isoformat(), (auj - timedelta(8)).isoformat(); c, p = parc.bilan(a1, b1), parc.bilan(a0, b0)
        first = min([r['date'] for r in parc.mf + parc.mm] or [j]); ok = first <= a0
        ec = lambda x, y: '—' if not ok or not y else (lambda e: '=' if e == 0 else f'{"+" if e > 0 else "-"} {abs(e)} %')(round((x / y - 1) * 100))
        rows = [[t, fmt(c[k]), fmt(p[k]) if ok else '—', ec(c[k], p[k])] for t, k in (('Dépenses totales (DA)', 'tot'), ('Carburant (DA)', 'tf'), ('Entretien et pannes (DA)', 'tm'), ('Litres', 'L'), ('Pleins', 'np'), ('Vidanges', 'nv'), ('Pannes', 'pan'))]
        E += sec(f'Bilan de la semaine du {fj(a1)} au {fd(b1)}', tab(['Indicateur', 'Cette semaine', 'Semaine précédente', 'Écart'], rows, [62, 40, 45, 35], 'lrrr'))
        if not ok: E.append(Paragraph(f'Comparaison impossible : premières données le {fd(first)}.', sty(fontSize=7.5, textColor=G, spaceBefore=2)))
        top = sorted(((v, k) for k, v in c['V'].items() if v > 0), reverse=True)[:5]
        if top: E += [Spacer(1, 6), tab(['Plus fortes dépenses de la semaine', 'Modèle', 'Montant (DA)', 'Part'], [[parc.lab.get(k, k), parc.mod(k) or '—', fmt(v), f"{fmt(v / c['tot'] * 100)} %"] for v, k in top], [62, 50, 40, 30], 'llrr')]
        sem = (c, p, ok, a1, b1, ec)
    if ctl:
        cou = lambda t, l: 'Toute la flotte' if t.startswith('Véhicules') and len(l) >= nv else ('\n' if ' : ' in l[0] else ', ').join(l[:5]) + (f' et {len(l) - 5} autre{"s" if len(l) > 6 else ""}' if len(l) > 5 else '')
        E += sec('Données à compléter ou à vérifier', tab(['Contrôle', 'Nombre', 'Détail', 'Action'], [[t, str(len(l)), cou(t, l), x] for t, l, x in ctl], [44, 16, 87, 35], 'lcll'))
    E += [Spacer(1, 6), Fin(n[0] + 1)]
    logo = os.path.join(ICI, 'logo.png'); from reportlab.lib.utils import ImageReader; im = ImageReader(logo); iw, ih = im.getSize()
    from reportlab.pdfgen.canvas import Canvas
    class CV(Canvas):
        def __init__(s, *a, **k): super().__init__(*a, **k); s._p = []
        def showPage(s): s._p.append(dict(s.__dict__)); s._startPage()
        def save(s):
            for i, d in enumerate(s._p):
                s.__dict__.update(d); s.setFillColor(G); s.setFont('Helvetica', 7.4); s.drawString(X, 9 * mm, f"{S['soc']} · Rapport journalier du {fd(h)} · données au {fd(j)} {maint}"); s.drawRightString(W - X, 9 * mm, f'Page {i + 1} / {len(s._p)}'); super().showPage()
            super().save()
    def tete(c, d):
        c.drawImage(im, X, H - 28 * mm, 18 * mm * iw / ih, 18 * mm, mask='auto'); c.setFillColor(N); c.setFont('Helvetica-Bold', 14); c.drawString(X + 24 * mm, H - 17.5 * mm, S['soc'] or ''); c.setFillColor(G); c.setFont('Helvetica', 9); c.drawString(X + 24 * mm, H - 23 * mm, f'{FLT} · {LIEU}')
        c.setFont('Helvetica', 8.6); c.drawRightString(W - X, H - 15 * mm, 'Réf. : ' + ref); c.drawRightString(W - X, H - 19.8 * mm, f'Édité le {fd(j)} à {maint}'); c.setStrokeColor(N); c.setLineWidth(2); c.line(X, H - 31 * mm, W - X, H - 31 * mm)
    fr = lambda i, top: Frame(X, 15 * mm, CW, H - 15 * mm - top, 0, 0, 0, 0, id=i)
    doc = BaseDocTemplate(sortie, pagesize=A4, title=f'Rapport journalier {fd(h)}', author=S['soc'] or ''); doc.addPageTemplates([PageTemplate('p1', [fr('a', 35 * mm)], onPage=tete, autoNextPageTemplate='p2'), PageTemplate('p2', [fr('b', 15 * mm)])]); doc.build(E, canvasmaker=CV)
    # resume pour la conversation
    R = [f'**Rapport journalier du {fd(h)}** ({ref})', '']
    if pts:
        R.append(f'**{pl(len(pts), "point")} à surveiller' + (f', dont {pl(urg, "urgent")}' if urg else '') + '**')
        R += [f"- {'🔴' if p['l'] >= 3 else '🟠' if p['l'] == 2 else '🟡'} {p['m']} · {p['c']} : {p['t']}" + (' *(nouveau)*' if p['i'] in NK else '') for p in pts[:8]]
        if len(pts) > 8: R.append(f'- et {len(pts) - 8} de plus dans le PDF')
    else: R.append('**Aucune alerte dans les données enregistrées.**')
    if prepa: R += ['', '**À préparer** : ' + prepa]
    if lim: R.append(f'Limites : {lim}.')
    if regl: R += ['', f'**Réglés depuis hier : {len(regl)}**'] + [f"- {p['m']} · {com(p)}" for p in regl[:6]]
    R += ['', f"**Hier** : {pl(len(f), 'plein')}, {fmt(Lt, 1)} L, {da(jr['tf'])} · {pl(len(m), 'intervention')}" + (f", {da(jr['tm'])}" if jr['tm'] else ' (coût non saisi)' if m else '')]
    gros = sorted((r for r in f if num(r.get('mnt'))), key=lambda r: -F(r['mnt']))[:3]
    if gros: R.append('Plus gros pleins : ' + ', '.join(f"{r['mat']} ({da(F(r['mnt']))})" for r in gros))
    R.append(f"Cumul du mois : {da(mois['tot'])}")
    if sem: c, p, ok, a1, b1, ec = sem; R += ['', f"**Semaine du {fj(a1)} au {fj(b1)}** : {da(c['tot'])}, {pl(c['np'], 'plein')}, {fmt(c['L'])} L, {pl(c['nv'], 'vidange')}" + (f" (dépenses {ec(c['tot'], p['tot'])} par rapport à la semaine précédente)" if ok else '')]
    if ctl: R += ['', '**À compléter** : ' + ' · '.join(f'{t.lower()} : {len(l)}' for t, l, _ in ctl)]
    return '\n'.join(R)

if __name__ == '__main__':
    n = datetime.now(TZ); a = D(sys.argv[3]) if len(sys.argv) > 3 else n.date()
    print(faire(lire(sys.argv[1]), sys.argv[2], a, n.strftime('%H:%M')))
