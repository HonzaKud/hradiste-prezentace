# Obec Hradiště – proměny obce

Fotografická prezentace obecních projektů a života v obci v období 2023–2026.

Web: https://honzakud.github.io/hradiste-prezentace/

## Ovládání

Otevři `index.html` nebo webovou adresu. Šipky vlevo a vpravo přepínají snímky a pozastaví automatiku. Tlačítko Spustit automaticky spustí přehrávání; interval lze vybrat. Mezerník přehrává nebo pozastavuje. Celá obrazovka je dostupná tlačítkem nebo klávesou F11. Přehrávání se zastaví na konci.

## Úpravy

Pořadí, popisky a odkazy na fotografie jsou v `slides.js`. Zachovávej stabilní ID snímků. Fotografie pro web jsou v `assets/photos`; používej optimalizované kopie, nikoli velké originály.

GitHub Pages: nasazení z větve `main`, složka `/ (root)`. Není potřeba build ani externí knihovny. Soubor `.nojekyll` vypíná zpracování Jekyllem. Prezentace funguje také místně bez internetu.

## Velikost a načítání

Fotografie jsou ve WebP, nejvýše 1600 × 1200 px, celkem přibližně 8,65 MB; dvě titulní stránky dokumentů zůstávají PNG. Slide se přepne až po načtení a dekódování všech jeho obrázků. Přednačítá se pouze následující slide. Interval automatiky běží až od dokončeného zobrazení.

## Telefon

Pro prohlížení prezentace doporučujeme otočit telefon na šířku. Fotografie zůstávají vedle sebe a dole je kompaktní navigace Předchozí / Další s číslem snímku. Automatika, interval a celá obrazovka jsou pod Nastavením. Na výšku se fotografie skládají pod sebe.
