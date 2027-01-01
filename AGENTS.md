# ChineseAttractions — regles agent

## Faits figes C-ETA (verifies ambassades Chine NZ/Perou/Coree, 2027-01-01 — ne pas re-deriver)

- **C-ETA live le 4 janvier 2027** (heure de Beijing) — portail officiel consular.mfa.gov.cn/CETA/
- Premiere vague : Japon, Coree du Sud, Nouvelle-Zelande, Perou (passeports ordinaires visa-free)
- Transition 4 jan -> 31 mars 2027 : entree visa-free possible SANS C-ETA (inspection normale)
- **Obligatoire a partir du 1er avril 2027** — sans C-ETA approuve = visa consulaire requis
- Validite 2 ans une fois approuve (notice ambassade Perou)
- Inconnues HONNETES a ne jamais inventer : prix, delai de traitement, donnees du formulaire —
  les notices ne les mentionnent pas. Toute extension aux 45 autres pays = NON confirmee officiellement.
- Guide live : /blog/china-ceta-guide + section breaking sur /blog/china-visa-free-countries
  + maillage visa-requirements. Angle SEO : expansion future aux 49 pays = maj immediate quand
  annoncee (le moniteur CHINA de news_monitor.py surveille).
- **US PAS concernes** (pas visa-free Chine — visa classique ou transit 240h, inchanges).

## Infra

- Cle IndexNow = feb4c43632447c2 (COURTE, 16 chars — pas la version longue mutualisee,
  une soumission avec cle longue echoue en silence malgre le 202 initial).
- Sitemap manuel : ajouter le slug dans app/sitemap.ts travelGuides.
- Visa-free list = 49 pays jusqu'au 31 dec 2028 (MFA 1er dec 2026).
