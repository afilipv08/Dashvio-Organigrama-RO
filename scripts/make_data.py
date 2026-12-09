#!/usr/bin/env python3
"""Generează data/sections.json. Salariile sunt BRUT lunar, în mii RON (min, max). Net/EUR se calculează în aplicație.
Rulează: python3 scripts/make_data.py"""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent

# grp: top = conducere · mgr = manageri · spec = specialiști · oper = execuție/junior
def P(id, parent, dept, title, level, grp, lo, hi, hc):
    return dict(id=id, parent=parent, dept=dept, title=title, level=level, g=grp, min=lo, max=hi, hc=hc)

# ───────────────────────── 1. Producție Automotive (2000 angajați)
auto = [
 P('ceo', None, 'Conducere', 'CEO / General Manager', 'G10', 'top', 55, 95, 1),
 P('prod-dir', 'ceo', 'Producție', 'Director Producție (COO)', 'G9', 'top', 30, 50, 1),
 P('prod-mgr', 'prod-dir', 'Producție', 'Manager Producție (hală / linie)', 'G8', 'mgr', 18, 28, 8),
 P('prod-shift', 'prod-mgr', 'Producție', 'Șef de secție / Shift manager', 'G7', 'spec', 12, 17, 24),
 P('prod-tl', 'prod-shift', 'Producție', 'Team leader / Supervizor', 'G5', 'oper', 7, 10, 90),
 P('prod-opq', 'prod-tl', 'Producție', 'Operator calificat', 'G4', 'oper', 5.8, 6.8, 520),
 P('prod-op', 'prod-tl', 'Producție', 'Operator linie', 'G3', 'oper', 4.8, 5.8, 620),
 P('q-dir', 'ceo', 'Calitate', 'Director Calitate', 'G9', 'top', 28, 45, 1),
 P('q-mgr', 'q-dir', 'Calitate', 'Manager Calitate (NPL / Client)', 'G8', 'mgr', 17, 26, 4),
 P('q-sr', 'q-mgr', 'Calitate', 'Inginer calitate senior (NPL, SQE)', 'G7', 'spec', 12, 17, 10),
 P('q-eng', 'q-sr', 'Calitate', 'Inginer calitate', 'G6', 'spec', 8.5, 12, 25),
 P('q-insp', 'q-eng', 'Calitate', 'Controlor / inspector calitate', 'G4', 'oper', 5.5, 7.5, 120),
 P('t-dir', 'ceo', 'Inginerie de producție și mentenanță', 'Director Inginerie de producție', 'G9', 'top', 28, 45, 1),
 P('t-mgr', 't-dir', 'Inginerie de producție și mentenanță', 'Manager Industrializare / Mentenanță', 'G8', 'mgr', 17, 26, 4),
 P('t-sr', 't-mgr', 'Inginerie de producție și mentenanță', 'Inginer proces / produs senior', 'G7', 'spec', 12, 17, 20),
 P('t-eng', 't-sr', 'Inginerie de producție și mentenanță', 'Inginer proces / mentenanță', 'G6', 'spec', 8.5, 12.5, 55),
 P('t-tech', 't-eng', 'Inginerie de producție și mentenanță', 'Tehnician mentenanță / reglor', 'G5', 'oper', 6, 8.5, 130),
 P('r-dir', 'ceo', 'R&D', 'Director R&D (CTO)', 'G9', 'top', 32, 50, 1),
 P('r-hw-m', 'r-dir', 'R&D', 'Manager R&D Hardware și optică', 'G8', 'mgr', 19, 30, 1),
 P('r-hw-l', 'r-hw-m', 'R&D', 'Lead engineer optică / electronică', 'G7', 'spec', 14, 20, 4),
 P('r-hw-e', 'r-hw-l', 'R&D', 'Inginer optică / electronică HUD', 'G6', 'spec', 9.5, 14, 20),
 P('r-sw-m', 'r-dir', 'R&D', 'Manager R&D Software și embedded', 'G8', 'mgr', 19, 30, 1),
 P('r-sw-l', 'r-sw-m', 'R&D', 'Lead engineer software / embedded', 'G7', 'spec', 14, 20, 4),
 P('r-sw-e', 'r-sw-l', 'R&D', 'Inginer embedded / software (AUTOSAR)', 'G6', 'spec', 9.5, 14, 22),
 P('r-val-m', 'r-dir', 'R&D', 'Manager Validare și testare', 'G8', 'mgr', 19, 30, 1),
 P('r-val-e', 'r-val-m', 'R&D', 'Inginer validare / testare (DV, PV)', 'G6', 'spec', 9.5, 14, 14),
 P('r-lab', 'r-val-e', 'R&D', 'Tehnician laborator / prototipuri', 'G5', 'oper', 6, 8.5, 25),
 P('r-mec-m', 'r-dir', 'R&D', 'Manager Design mecanic și NPI', 'G8', 'mgr', 19, 30, 1),
 P('r-mec-l', 'r-mec-m', 'R&D', 'Lead design mecanic', 'G7', 'spec', 14, 20, 2),
 P('r-mec-e', 'r-mec-l', 'R&D', 'Inginer design mecanic / NPI', 'G6', 'spec', 9.5, 14, 10),
 P('l-dir', 'ceo', 'Logistică și achiziții', 'Director Supply Chain', 'G9', 'top', 28, 42, 1),
 P('l-mgr', 'l-dir', 'Logistică și achiziții', 'Manager Logistică / Achiziții', 'G8', 'mgr', 16, 25, 3),
 P('l-plan', 'l-mgr', 'Logistică și achiziții', 'Planner / Buyer / Specialist', 'G6', 'spec', 8, 13, 30),
 P('l-wh', 'l-plan', 'Logistică și achiziții', 'Magaziner / operator depozit', 'G4', 'oper', 4.8, 6.5, 126),
 P('f-dir', 'ceo', 'Financiar', 'Director Financiar (CFO)', 'G9', 'top', 32, 50, 1),
 P('f-mgr', 'f-dir', 'Financiar', 'Controller / Contabil șef', 'G8', 'mgr', 17, 26, 3),
 P('f-an', 'f-mgr', 'Financiar', 'Analist / Contabil', 'G6', 'spec', 7, 12, 46),
 P('h-dir', 'ceo', 'HR, HSE și administrativ', 'Director HR', 'G9', 'top', 26, 40, 1),
 P('h-mgr', 'h-dir', 'HR, HSE și administrativ', 'Manager HR / HSE', 'G8', 'mgr', 15, 23, 3),
 P('h-spec', 'h-mgr', 'HR, HSE și administrativ', 'Specialist HR / HSE', 'G6', 'spec', 7, 11, 26),
 P('h-asst', 'h-spec', 'HR, HSE și administrativ', 'Asistent / recepție', 'G4', 'oper', 4.8, 6, 20),
]

# ───────────────────────── 2. Securitate IT
sec = [
 P('ceo', None, 'Conducere', 'CEO', 'CEO', 'top', 80, 140, 1),
 P('ciso', 'ceo', 'Conducere', 'CISO (Chief Information Security Officer)', 'C-level', 'top', 55, 95, 1),
 P('soc-h', 'ciso', 'SOC și răspuns la incidente', 'Head of SOC & Incident Response', 'Head', 'top', 40, 60, 1),
 P('soc-m', 'soc-h', 'SOC și răspuns la incidente', 'SOC Manager', 'Manager', 'mgr', 30, 45, 2),
 P('soc-l', 'soc-m', 'SOC și răspuns la incidente', 'Threat hunter / IR Lead', 'Lead', 'spec', 28, 40, 4),
 P('soc-2', 'soc-l', 'SOC și răspuns la incidente', 'SOC Analyst L2', 'Mid', 'spec', 14, 22, 8),
 P('soc-1', 'soc-2', 'SOC și răspuns la incidente', 'SOC Analyst L1', 'Junior', 'oper', 8, 12, 12),
 P('app-h', 'ciso', 'AppSec și ofensiv', 'Head of AppSec & Offensive Security', 'Head', 'top', 40, 60, 1),
 P('app-a', 'app-h', 'AppSec și ofensiv', 'Security Architect', 'Lead', 'spec', 30, 45, 2),
 P('app-p', 'app-a', 'AppSec și ofensiv', 'Penetration Tester Senior', 'Senior', 'spec', 22, 36, 5),
 P('app-e', 'app-p', 'AppSec și ofensiv', 'AppSec Engineer', 'Mid', 'spec', 14, 24, 6),
 P('app-j', 'app-e', 'AppSec și ofensiv', 'Junior Security Analyst', 'Junior', 'oper', 8, 12, 3),
 P('grc-h', 'ciso', 'GRC și confidențialitate', 'Head of GRC & Privacy', 'Head', 'top', 35, 55, 1),
 P('grc-m', 'grc-h', 'GRC și confidențialitate', 'GRC Manager', 'Manager', 'mgr', 25, 38, 2),
 P('grc-s', 'grc-m', 'GRC și confidențialitate', 'Specialist GRC / DPO', 'Senior', 'spec', 18, 28, 4),
 P('grc-a', 'grc-s', 'GRC și confidențialitate', 'Analist conformitate (ISO 27001, NIS2)', 'Mid', 'spec', 11, 17, 5),
 P('se-h', 'ciso', 'Security Engineering și cloud', 'Head of Security Engineering', 'Head', 'top', 40, 60, 1),
 P('se-a', 'se-h', 'Security Engineering și cloud', 'Cloud Security Architect', 'Lead', 'spec', 30, 45, 2),
 P('se-s', 'se-a', 'Security Engineering și cloud', 'Security Engineer Senior (IAM, rețea, endpoint)', 'Senior', 'spec', 22, 34, 6),
 P('se-m', 'se-s', 'Security Engineering și cloud', 'Security Engineer', 'Mid', 'spec', 14, 22, 6),
]

# ───────────────────────── 3. Big Data și Data Engineering
bd = [
 P('ceo', None, 'Conducere', 'CEO', 'CEO', 'top', 80, 140, 1),
 P('cdo', 'ceo', 'Conducere', 'CDO (Chief Data Officer)', 'C-level', 'top', 55, 95, 1),
 P('de-h', 'cdo', 'Data Engineering', 'Head of Data Engineering', 'Head', 'top', 40, 60, 1),
 P('de-m', 'de-h', 'Data Engineering', 'Engineering Manager', 'Manager', 'mgr', 32, 48, 3),
 P('de-l', 'de-m', 'Data Engineering', 'Staff / Principal Data Engineer', 'Lead', 'spec', 30, 45, 5),
 P('de-s', 'de-l', 'Data Engineering', 'Senior Data Engineer (Spark, Kafka)', 'Senior', 'spec', 20, 30, 18),
 P('de-e', 'de-s', 'Data Engineering', 'Data Engineer', 'Mid', 'spec', 12, 19, 20),
 P('de-j', 'de-e', 'Data Engineering', 'Junior Data Engineer', 'Junior', 'oper', 8, 12, 10),
 P('dp-h', 'cdo', 'Platformă de date', 'Head of Data Platform', 'Head', 'top', 40, 60, 1),
 P('dp-a', 'dp-h', 'Platformă de date', 'Data Platform Architect (lakehouse)', 'Lead', 'spec', 32, 46, 3),
 P('dp-s', 'dp-a', 'Platformă de date', 'DataOps Engineer Senior', 'Senior', 'spec', 20, 30, 8),
 P('dp-e', 'dp-s', 'Platformă de date', 'DataOps Engineer', 'Mid', 'spec', 13, 19, 8),
 P('bi-h', 'cdo', 'Analytics și BI', 'Head of Analytics & BI', 'Head', 'top', 35, 55, 1),
 P('bi-m', 'bi-h', 'Analytics și BI', 'Analytics Manager', 'Manager', 'mgr', 26, 40, 2),
 P('bi-s', 'bi-m', 'Analytics și BI', 'Senior Data Analyst / BI Developer', 'Senior', 'spec', 17, 26, 10),
 P('bi-e', 'bi-s', 'Analytics și BI', 'Data Analyst', 'Mid', 'spec', 10, 16, 12),
 P('bi-j', 'bi-e', 'Analytics și BI', 'Junior Data Analyst', 'Junior', 'oper', 7, 10, 6),
 P('gv-h', 'cdo', 'Guvernanță și calitatea datelor', 'Head of Data Governance', 'Head', 'top', 35, 55, 1),
 P('gv-l', 'gv-h', 'Guvernanță și calitatea datelor', 'Data Steward / Governance Lead', 'Lead', 'spec', 24, 36, 2),
 P('gv-a', 'gv-l', 'Guvernanță și calitatea datelor', 'Data Quality Analyst', 'Mid', 'spec', 11, 17, 6),
]

# ───────────────────────── 4. Aplicații Apple (iOS, macOS, watchOS, visionOS)
ap = [
 P('ceo', None, 'Conducere', 'CEO', 'CEO', 'top', 80, 140, 1),
 P('cto', 'ceo', 'Conducere', 'CTO', 'C-level', 'top', 60, 100, 1),
 P('ios-h', 'cto', 'iOS și iPadOS', 'Head of Apple Platform Engineering', 'Head', 'top', 42, 65, 1),
 P('ios-m', 'ios-h', 'iOS și iPadOS', 'Engineering Manager', 'Manager', 'mgr', 32, 48, 3),
 P('ios-l', 'ios-m', 'iOS și iPadOS', 'Principal / Lead iOS Engineer', 'Lead', 'spec', 30, 42, 4),
 P('ios-s', 'ios-l', 'iOS și iPadOS', 'Senior iOS Developer (Swift, SwiftUI)', 'Senior', 'spec', 20, 29, 14),
 P('ios-e', 'ios-s', 'iOS și iPadOS', 'iOS Developer', 'Mid', 'spec', 12, 19, 14),
 P('ios-j', 'ios-e', 'iOS și iPadOS', 'Junior iOS Developer', 'Junior', 'oper', 8, 12, 6),
 P('mac-l', 'ios-h', 'macOS, watchOS și visionOS', 'Tech Lead macOS / Swift', 'Lead', 'spec', 30, 42, 2),
 P('mac-s', 'mac-l', 'macOS, watchOS și visionOS', 'Senior Swift Developer', 'Senior', 'spec', 20, 29, 6),
 P('mac-e', 'mac-s', 'macOS, watchOS și visionOS', 'Developer macOS / watchOS', 'Mid', 'spec', 12, 19, 6),
 P('ds-h', 'cto', 'Design (Apple HIG)', 'Head of Design', 'Head', 'top', 36, 55, 1),
 P('ds-l', 'ds-h', 'Design (Apple HIG)', 'Lead UX / UI Designer', 'Lead', 'spec', 24, 36, 2),
 P('ds-p', 'ds-l', 'Design (Apple HIG)', 'Product Designer', 'Mid', 'spec', 14, 24, 6),
 P('qa-m', 'ios-h', 'QA și lansare', 'QA Manager', 'Manager', 'mgr', 25, 38, 1),
 P('qa-s', 'qa-m', 'QA și lansare', 'QA Automation Engineer (XCUITest)', 'Senior', 'spec', 16, 26, 6),
 P('qa-e', 'qa-s', 'QA și lansare', 'QA Engineer', 'Mid', 'spec', 9, 15, 8),
 P('rel', 'qa-m', 'QA și lansare', 'Release & App Store Manager', 'Senior', 'spec', 17, 26, 1),
 P('mdo', 'ios-h', 'Mobile DevOps', 'Mobile DevOps Engineer (Fastlane, Xcode Cloud)', 'Senior', 'spec', 20, 30, 3),
]

# ───────────────────────── 5. Cloud și DevOps / SRE
cl = [
 P('ceo', None, 'Conducere', 'CEO', 'CEO', 'top', 80, 140, 1),
 P('cto', 'ceo', 'Conducere', 'CTO', 'C-level', 'top', 60, 100, 1),
 P('pl-h', 'cto', 'Platform și DevOps', 'Head of Platform Engineering', 'Head', 'top', 42, 65, 1),
 P('pl-m', 'pl-h', 'Platform și DevOps', 'DevOps Manager', 'Manager', 'mgr', 32, 46, 2),
 P('pl-l', 'pl-m', 'Platform și DevOps', 'Principal / Lead DevOps Engineer', 'Lead', 'spec', 30, 42, 4),
 P('pl-s', 'pl-l', 'Platform și DevOps', 'Senior DevOps / Cloud Engineer', 'Senior', 'spec', 20, 29, 14),
 P('pl-e', 'pl-s', 'Platform și DevOps', 'DevOps Engineer', 'Mid', 'spec', 13, 20, 14),
 P('pl-j', 'pl-e', 'Platform și DevOps', 'Junior DevOps Engineer', 'Junior', 'oper', 8, 12, 6),
 P('sr-h', 'cto', 'SRE și observabilitate', 'Head of SRE', 'Head', 'top', 40, 60, 1),
 P('sr-l', 'sr-h', 'SRE și observabilitate', 'SRE Lead', 'Lead', 'spec', 29, 41, 3),
 P('sr-s', 'sr-l', 'SRE și observabilitate', 'Senior SRE', 'Senior', 'spec', 21, 31, 8),
 P('sr-e', 'sr-s', 'SRE și observabilitate', 'SRE Engineer', 'Mid', 'spec', 13, 20, 8),
 P('ar-a', 'cto', 'Arhitectură cloud și FinOps', 'Principal Cloud Architect', 'Lead', 'spec', 33, 48, 3),
 P('ar-f', 'ar-a', 'Arhitectură cloud și FinOps', 'FinOps Analyst', 'Mid', 'spec', 13, 20, 3),
 P('no-m', 'cto', 'NOC și suport infrastructură', 'NOC Manager', 'Manager', 'mgr', 22, 34, 1),
 P('no-2', 'no-m', 'NOC și suport infrastructură', 'NOC / Support Engineer L2', 'Mid', 'spec', 9, 15, 8),
 P('no-1', 'no-2', 'NOC și suport infrastructură', 'NOC / Support Engineer L1', 'Junior', 'oper', 6.5, 9, 10),
]

# ───────────────────────── 6. AI și Machine Learning
ai = [
 P('ceo', None, 'Conducere', 'CEO', 'CEO', 'top', 80, 140, 1),
 P('caio', 'ceo', 'Conducere', 'Chief AI Officer / VP AI', 'C-level', 'top', 55, 95, 1),
 P('ml-h', 'caio', 'ML Engineering', 'Head of ML Engineering', 'Head', 'top', 42, 65, 1),
 P('ml-m', 'ml-h', 'ML Engineering', 'ML Engineering Manager', 'Manager', 'mgr', 32, 48, 2),
 P('ml-l', 'ml-m', 'ML Engineering', 'Staff ML Engineer', 'Lead', 'spec', 33, 48, 4),
 P('ml-s', 'ml-l', 'ML Engineering', 'Senior ML Engineer', 'Senior', 'spec', 22, 34, 10),
 P('ml-e', 'ml-s', 'ML Engineering', 'ML Engineer', 'Mid', 'spec', 14, 22, 10),
 P('ml-j', 'ml-e', 'ML Engineering', 'Junior ML Engineer', 'Junior', 'oper', 9, 13, 4),
 P('rs-h', 'caio', 'Cercetare și Data Science', 'Head of Research', 'Head', 'top', 42, 65, 1),
 P('rs-l', 'rs-h', 'Cercetare și Data Science', 'Principal Scientist', 'Lead', 'spec', 34, 50, 3),
 P('rs-s', 'rs-l', 'Cercetare și Data Science', 'Senior Data Scientist', 'Senior', 'spec', 21, 32, 8),
 P('rs-e', 'rs-s', 'Cercetare și Data Science', 'Data Scientist', 'Mid', 'spec', 13, 20, 8),
 P('mo-l', 'caio', 'MLOps și platformă AI', 'MLOps Lead', 'Lead', 'spec', 30, 42, 2),
 P('mo-s', 'mo-l', 'MLOps și platformă AI', 'Senior MLOps Engineer', 'Senior', 'spec', 21, 31, 6),
 P('mo-e', 'mo-s', 'MLOps și platformă AI', 'MLOps Engineer', 'Mid', 'spec', 13, 20, 4),
 P('pm-m', 'caio', 'Produs AI și AI responsabil', 'AI Product Manager', 'Manager', 'mgr', 28, 42, 3),
 P('pm-r', 'pm-m', 'Produs AI și AI responsabil', 'Specialist Responsible AI / etică', 'Senior', 'spec', 18, 28, 2),
]

SRC_IT = [
 {'t': 'International Work Finder, Barometrul Salariilor 2026 (IT: mediană netă ~11.750 lei)', 'u': 'https://www.revistabiz.ro/international-work-finder-topul-domeniilor-care-ofera-cele-mai-mari-salarii-din-romania/'},
 {'t': 'eJobs / Financiarul: IT Architect ~17.300 net, Cybersecurity peste 20.000 net, DevOps ~14.800 net', 'u': 'https://financiarul.ro/actualitate/salarii-de-peste-20-000-de-lei-in-2026-ce-domenii-domina-piata-muncii-in-romania-si-ue/'},
 {'t': 'PayTable via Financiarul: seniori iOS / Java 12.000–16.000 net, juniori 5.000–7.000 net (București)', 'u': 'https://financiarul.ro/bani/veniturile-salariale-din-sectorul-it-cresc-in-medie-cu-10/'},
 {'t': 'Folositor.ro: DevOps ~15.500 brut ≈ 12.150 net', 'u': 'https://folositor.ro/ghid/cat-castiga-un-devops-in-romania-2026'},
]
SRC_AUTO = [
 {'t': 'eJobs, Ghidul salarial 2026 (inginer automotive ~6.800 lei net)', 'u': 'https://www.zf.ro/well-wealth/cum-arata-salariile-din-inginerie-in-2026-companiile-ofera-mult-mai-23155134'},
 {'t': 'Revista Cariere: manager calitate 2.000–3.500 € net, director fabrică 3.000–4.500 € net (orientativ, sursă mai veche)', 'u': 'https://revistacariere.ro/inspiratie/cover-story/cat-se-castiga-in-industria-electronicelor-auto'},
]

sections = [
 dict(id='auto', name='Producție Automotive', icon='cog', kind='Industrie', size='companie de 2.000 de angajați',
      desc='Producător auto din România: producție, calitate, R&D, inginerie de producție, logistică, financiar, HR.', depts=[], pos=auto, src=SRC_AUTO),
 dict(id='sec', name='Securitate IT', icon='lock', kind='IT', size='divizie de securitate',
      desc='CISO → SOC, AppSec și pentest, GRC, security engineering.', depts=[], pos=sec, src=SRC_IT),
 dict(id='bigdata', name='Big Data', icon='chart', kind='IT', size='divizie de date',
      desc='CDO → data engineering, platformă de date, analytics, guvernanță.', depts=[], pos=bd, src=SRC_IT),
 dict(id='apple', name='Aplicații Apple', icon='phone', kind='IT', size='divizie de aplicații Apple',
      desc='iOS, iPadOS, macOS, watchOS, visionOS: engineering, design, QA și lansare.', depts=[], pos=ap, src=SRC_IT),
 dict(id='cloud', name='Cloud & DevOps', icon='cloud', kind='IT', size='divizie de infrastructură',
      desc='CTO → platform, SRE, arhitectură cloud și FinOps, NOC.', depts=[], pos=cl, src=SRC_IT),
 dict(id='ai', name='AI & Machine Learning', icon='spark', kind='IT', size='divizie de AI',
      desc='Chief AI Officer → ML engineering, cercetare, MLOps, produs AI.', depts=[], pos=ai, src=SRC_IT),
]
for s in sections:
    seen = []
    for p in s['pos']:
        if p['dept'] not in seen:
            seen.append(p['dept'])
    s['depts'] = seen
    ids = {p['id'] for p in s['pos']}
    assert all(p['parent'] is None or p['parent'] in ids for p in s['pos']), s['id']
    print(s['id'], sum(p['hc'] for p in s['pos']))
assert sum(p['hc'] for p in auto) == 2000
(R / 'data').mkdir(exist_ok=True)
(R / 'data/sections.json').write_text(json.dumps(sections, ensure_ascii=False, indent=1), encoding='utf-8')
