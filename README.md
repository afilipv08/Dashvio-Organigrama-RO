# Dashivo Organigrame

Platformă web pe secțiuni, în stil Dashivo: organigramă de la CEO la execuție, grilă salarială (net/brut, RON/EUR) și scenarii de cost.

Secțiuni: Producție Automotive (2.000 angajați, cu R&D), Securitate IT, Big Data, Aplicații Apple, Cloud & DevOps, AI & Machine Learning.

- Date: `python3 scripts/make_data.py` generează `data/sections.json` (salarii brute lunare, mii RON)
- Reconstruire: `python3 scripts/build.py` produce `index.html` (self-contained)
- Publicare: workflow-ul copiază `main` pe `gh-pages` la fiecare push
- Intervalele salariale sunt estimări orientative din repere publice de piață

## v1.1 (2026-12-17)

Standard vizual Dashivo: logo fin în meniu, meniu îngust, iconițe mici, fără texte tăiate, favicon propriu și doar numele aplicației în tab (`standard.css`).
